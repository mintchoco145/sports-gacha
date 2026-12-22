import ast, io
from PIL import Image
from openpyxl import Workbook
from openpyxl.drawing.image import Image as XI
from openpyxl.styles import Alignment, Font, PatternFill, Border, Side

s=open("cardnews/make.py",encoding="utf-8").read()
cards=ast.literal_eval(s[s.index("cards=[")+6:s.index("\nthumbs")])
SRC="cardnews/source/"
P={
"1편_1":"배낭을 메고 웃으며 손 흔들기. 뒤에는 지구, 비행기, 구름. 여백은 하늘색.",
"1편_2":"미국 카페 계산대에서 영수증을 들고 당황. 눈은 청록색, 이마에 땀방울 하나. 여백은 크림색.",
"1편_3":"일본 거리에서 지도를 들고 설레게 둘러보기. 벚꽃, 작은 상점, 문이 열린 택시. 여백은 연한 분홍색.",
"1편_4":"책상에서 헤드폰을 쓰고 공부하며 다짐하는 표정. 배낭은 의자에, 책과 빈 말풍선. 여백은 노란색.\n[수정] 위쪽 여백과 방 사이의 가로 경계선 없애기.",
"1편_5":"사무실에서 동물 동료 2~3명과 회의하며 설레게 웃기. 창밖에는 도시. 여백은 민트색.",
"1편_6":"노트북, 이력서, 화장품 병이 있는 책상에서 주먹 쥐고 웃기. 벽에 세계지도. 여백은 분홍색.\n[수정] 크림 단지, 토너 병, 선크림 튜브 추가.",
"1편_7":"커다란 선물 상자를 살짝 열며 윙크하기. 상자 안에 화장품과 반짝임. 여백은 연한 보라색.",
"2편_1":"배낭을 메고 화장품 병을 들고 설레게 웃기. 뒤에 지구와 비행기, 주변에 크림 단지와 선크림. 여백은 분홍색.",
"2편_2":"책상에서 영상통화를 바라보기. 화면에는 다른 색 목수건의 어른 수달과 미국 도시 배경. 여백은 하늘색.",
"2편_3":"거울 앞에서 화장품을 들고 설레게 웃기. 주변에 화장품과 반짝임. 여백은 분홍색.",
"2편_4":"노트북으로 동물 바이어와 화상회의. 옆에 화장품 샘플과 택배 상자. 여백은 민트색.",
"2편_5":"세계지도 앞에서 돋보기를 들고 당황. 지도 위에 화장품 아이콘. 여백은 크림색.",
"2편_6":"책상에서 이력서를 고치며 다짐하는 표정. 영어 책, 메모지, 화장품 병. 여백은 노란색.\n[수정] 메고 있는 배낭을 없애고 의자에 걸린 배낭만 남기기.",
"2편_7":"캐리어를 끌며 공항 창가를 걷다가 환하게 웃기. 창밖에 비행기. 여백은 하늘색.",
}
COMMON="첨부한 캐릭터 시트의 수달을 얼굴, 비율, 색, 소품, 그림체 그대로 유지. 세로 4:5. 위쪽 3분의 1은 제목 자리 여백. 시트 배치, 색상 칩, 글자, 로고는 넣지 않기."
SHEET_PROMPT='''"글로벌 라이프 도전기"의 주인공이 될 오리지널 캐릭터 시트.
[캐릭터] 세계 곳곳에서 새로운 생활에 도전하는 아기 수달. 머리가 큰 2등신, 청록색 눈, 분홍 볼터치, 갈색 털과 크림색 배. 코랄색 배낭, 지구본 키링, 노란 목수건.
[그림체] 귀여운 2D 벡터풍 동화 일러스트, 진한 남보라색 외곽선, 파스텔 톤.
[구성] 가로 16:9, 흰 배경. 전신 4방향, 표정 4가지(기쁨, 설렘, 당황, 다짐), 색상 팔레트. 글자와 로고 없음.'''

thin=Side(style="thin",color="D0CCDD")
def style(ws,widths):
    for k,w in widths.items(): ws.column_dimensions[k].width=w
    for row in ws.iter_rows():
        for c in row:
            c.alignment=Alignment(wrap_text=True,vertical="center",horizontal="center" if c.row==1 else "left")
            c.border=Border(left=thin,right=thin,top=thin,bottom=thin)
    for c in ws[1]:
        c.font=Font(bold=True,color="FFFFFF"); c.fill=PatternFill("solid",fgColor="2E2745")
def pic(ws,cell,path,w,h):
    b=io.BytesIO(); Image.open(path).convert("RGB").resize((w*2,h*2),Image.LANCZOS).save(b,"JPEG",quality=90); b.seek(0)
    x=XI(b); x.width,x.height=w,h; ws.add_image(x,cell)

wb=Workbook()
a=wb.active; a.title="개요"
a.append(["항목","내용"])
for r in [("프로젝트","글로벌 라이프 도전기 카드뉴스"),("캐릭터","아기 수달 (청록색 눈, 노란 목수건, 코랄 배낭, 지구본 키링)"),
          ("구성","1편 글로벌 라이프 도전기 7장 / 2편 K-뷰티 해외영업 7장"),("규격","1080 × 1350px (4:5)"),
          ("제작 도구","그림: Gemini / 기획·프롬프트·글자 편집: Claude")]:
    a.append(list(r))
style(a,{"A":16,"B":80})

c=wb.create_sheet("캐릭터 시트")
c.append(["캐릭터 시트","생성 프롬프트"]); c.append(["",SHEET_PROMPT])
style(c,{"A":72,"B":70}); c.row_dimensions[2].height=215
pic(c,"A2",SRC+"4.webp",496,279)

for part in ("1편","2편"):
    ws=wb.create_sheet(part)
    ws.append(["순서","완성 카드","제목","본문","그림 프롬프트(요약)"])
    rows=[x for x in cards if x[0].startswith(part)]
    for i,(name,n,title,body) in enumerate(rows,1):
        ws.append([f"{i}/{len(rows)}","","\n".join(title),"\n".join(body),P[name]])
    ws.append(["공통 조건","","","",COMMON])
    style(ws,{"A":10,"B":35,"C":28,"D":38,"E":55})
    for i,(name,*_) in enumerate(rows,2):
        ws.row_dimensions[i].height=232
        pic(ws,f"B{i}",f"cardnews/{name}.png",240,300)
    ws.row_dimensions[len(rows)+2].height=60
    ws.freeze_panes="A2"
wb.save("cardnews/글로벌라이프_카드뉴스.xlsx")

from openpyxl import load_workbook
for ws in load_workbook("cardnews/글로벌라이프_카드뉴스.xlsx"):
    print(ws.title, ws.max_row, len(ws._images))
