/* 클라우드 저장 (Supabase Auth 이메일 링크 + resume_data 테이블)
 * - config.js 가 비어 있으면 아무것도 하지 않아요.
 * - 이력서 페이지는 localStorage 에 저장하고, 이 파일은 그 값을 로그인한 사용자 계정에 동기화해요. */
(function(){
  'use strict';
  const cfg = window.SUPABASE_CONFIG || {};
  const btn = document.getElementById('cloudBtn');
  if(!btn || !cfg.url || !cfg.anonKey) return;
  btn.style.display = '';

  const KEYS = ['gbr2','gbr_cl','gbr_post'];
  const _set = Storage.prototype.setItem;
  let sb=null, user=null, timer=null, lastSaved='', syncedFor=null, msg='', bad=false, offline=false;
  const esc = s => String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const snap = () => { const o={}; KEYS.forEach(k=>{const v=localStorage.getItem(k); if(v!==null)o[k]=v}); return o };
  const same = (a,b) => KEYS.every(k=>(a[k]??null)===(b[k]??null));   // jsonb 는 키 순서를 보존하지 않아요
  const hhmm = () => new Date().toLocaleTimeString('ko-KR',{hour:'2-digit',minute:'2-digit'});

  /* ---- 화면 ---- */
  const st = document.createElement('style');
  st.textContent = `#cloudDlg{border:1px solid var(--line);border-radius:14px;padding:20px 22px;max-width:380px;width:92vw;font:inherit;color:var(--ink)}
  #cloudDlg::backdrop{background:rgba(20,30,45,.45)}
  #cloudDlg h3{margin:0 0 6px;font-size:16px;color:var(--accent)}
  #cloudDlg p{font-size:12.5px;line-height:1.6;color:var(--mute);margin:6px 0}
  #cloudDlg input{width:100%;font:inherit;font-size:14px;padding:9px 10px;border:1px solid var(--line);border-radius:8px;margin:8px 0}
  #cloudDlg .row{display:flex;gap:8px;flex-wrap:wrap;margin-top:10px}
  #cloudDlg button{font:inherit;font-size:13px;padding:8px 14px;border-radius:999px;border:1px solid var(--line);background:#fff;cursor:pointer}
  #cloudDlg button.primary{background:var(--accent);border-color:var(--accent);color:#fff}
  #cloudDlg button.danger{color:#b42318;border-color:#f1c7c2}
  #cloudDlg .stat{font-size:13px;color:var(--ink);background:var(--accent-soft);border-radius:8px;padding:8px 10px;margin:8px 0}
  #cloudDlg .stat.bad{background:#fdecea;color:#b42318}`;
  document.head.appendChild(st);
  const dlg = document.createElement('dialog'); dlg.id='cloudDlg'; document.body.appendChild(dlg);
  dlg.addEventListener('click',e=>{ if(e.target===dlg) dlg.close() });

  function label(){
    if(offline) return '☁️ 연결 실패';
    if(!user) return '☁️ 로그인';
    return bad ? '☁️ 오류' : '☁️ '+(msg||'연결됨');
  }
  function setMsg(m,isBad=false){ msg=m; bad=isBad; btn.textContent=label(); if(dlg.open) render() }
  btn.textContent = label();

  function render(){
    if(offline){
      dlg.innerHTML = `<h3>☁️ 클라우드 저장</h3><div class="stat bad">Supabase에 연결하지 못했어요. 인터넷 연결을 확인해 주세요.</div>
        <p>이력서는 이 브라우저에 계속 저장되고 있어요.</p><div class="row"><button id="cdClose">닫기</button></div>`;
    } else if(!user){
      dlg.innerHTML = `<h3>☁️ 클라우드 저장</h3>
        <p>이메일로 로그인하면 이력서·자소서가 <b>내 계정</b>에 저장돼서 다른 기기에서도 이어 쓸 수 있어요. 비밀번호 없이, 메일로 온 링크만 누르면 돼요.</p>
        <input id="cdEmail" type="email" placeholder="이메일 주소" autocomplete="email">
        <div class="row"><button class="primary" id="cdSend">로그인 링크 받기</button><button id="cdClose">닫기</button></div>
        ${msg?`<div class="stat ${bad?'bad':''}">${esc(msg)}</div>`:''}
        <p>본인만 읽고 쓸 수 있도록 보호돼요. 로그인하지 않아도 이력서는 이 브라우저에 저장돼요.</p>`;
    } else {
      dlg.innerHTML = `<h3>☁️ 클라우드 저장</h3><p>로그인: <b>${esc(user.email)}</b></p>
        <div class="stat ${bad?'bad':''}">${esc(msg||'연결됨')}</div>
        <p>내용을 고치면 약 1.5초 뒤 자동으로 저장돼요.</p>
        <div class="row"><button class="primary" id="cdPush">지금 저장</button><button id="cdPull">클라우드에서 불러오기</button></div>
        <div class="row"><button id="cdOut">로그아웃</button><button class="danger" id="cdDel">클라우드 데이터 삭제</button><button id="cdClose">닫기</button></div>`;
    }
    const $=id=>dlg.querySelector('#'+id);
    $('cdClose')&&($('cdClose').onclick=()=>dlg.close());
    $('cdSend')&&($('cdSend').onclick=sendLink);
    $('cdPush')&&($('cdPush').onclick=push);
    $('cdPull')&&($('cdPull').onclick=()=>pull(true));
    $('cdOut')&&($('cdOut').onclick=logout);
    $('cdDel')&&($('cdDel').onclick=wipe);
  }
  btn.onclick=()=>{ render(); dlg.showModal() };

  /* ---- 로그인 ---- */
  async function sendLink(){
    const email=dlg.querySelector('#cdEmail').value.trim();
    if(!/^\S+@\S+\.\S+$/.test(email)){ setMsg('이메일 주소를 확인해 주세요.',true); return }
    setMsg('메일을 보내는 중…');
    const {error}=await sb.auth.signInWithOtp({email,options:{emailRedirectTo:location.origin+location.pathname}});
    error ? setMsg('메일을 보내지 못했어요: '+error.message,true)
          : setMsg('메일을 보냈어요. 받은 편지함의 링크를 누르면 이 페이지로 돌아와 로그인돼요.');
  }
  async function logout(){ await sb.auth.signOut(); syncedFor=null; msg=''; bad=false; render(); btn.textContent=label() }

  /* ---- 동기화 ---- */
  async function push(){
    if(!user) return; const s=snap(); setMsg('저장 중…');
    const {error}=await sb.from('resume_data').upsert({user_id:user.id,data:s,updated_at:new Date().toISOString()});
    if(error){ setMsg('저장 실패: '+error.message,true); return }
    lastSaved=JSON.stringify(s); setMsg('저장됨 '+hhmm());
  }
  function schedule(){
    if(!user) return; clearTimeout(timer); setMsg('변경됨…');
    timer=setTimeout(()=>{ JSON.stringify(snap())!==lastSaved ? push() : setMsg('저장됨 '+hhmm()) },1500);
  }
  function restore(cloud){
    KEYS.forEach(k=>{ cloud[k]!=null ? _set.call(localStorage,k,cloud[k]) : localStorage.removeItem(k) });
    location.reload();
  }
  async function pull(manual){
    setMsg('불러오는 중…');
    const {data,error}=await sb.from('resume_data').select('data').maybeSingle();
    if(error){ setMsg('불러오기 실패: '+error.message,true); return }
    const local=snap(), hasLocal=local.gbr2!==undefined;
    if(!data){ if(manual){ setMsg('클라우드에 저장된 내용이 아직 없어요.') } else if(hasLocal){ await push() } else setMsg('연결됨'); return }
    const cloud=data.data||{};
    if(same(cloud,local)){ lastSaved=JSON.stringify(local); setMsg('저장됨 '+hhmm()); return }
    const useCloud = !hasLocal || confirm('클라우드에 저장된 이력서가 있어요.\n\n[확인] 클라우드 내용을 불러오기 (이 기기의 내용은 대체돼요)\n[취소] 이 기기의 내용으로 클라우드를 덮어쓰기');
    useCloud ? restore(cloud) : await push();
  }
  async function wipe(){
    if(!confirm('클라우드에 저장된 이력서·자소서를 완전히 삭제할까요?\n되돌릴 수 없어요. (이 브라우저의 내용은 그대로 남아요)')) return;
    const {error}=await sb.from('resume_data').delete().eq('user_id',user.id);
    error ? setMsg('삭제 실패: '+error.message,true) : (lastSaved='', setMsg('클라우드 데이터를 삭제했어요.'));
  }
  async function onUser(){
    if(!user||syncedFor===user.id) return;
    syncedFor=user.id; await pull(false);
  }

  /* 페이지가 localStorage 에 쓸 때마다 자동 저장을 예약 */
  Storage.prototype.setItem=function(k,v){ _set.call(this,k,v); if(this===localStorage&&KEYS.includes(k)) schedule() };

  (async function boot(){
    try{
      const mod=await import('https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm');
      sb=mod.createClient(cfg.url,cfg.anonKey);
    }catch(e){ offline=true; btn.textContent=label(); return }
    const {data}=await sb.auth.getSession(); user=data.session?.user||null; btn.textContent=label();
    sb.auth.onAuthStateChange((ev,sess)=>{ user=sess?.user||null; btn.textContent=label(); if(user) onUser() });
    if(user) onUser();
  })();
})();
