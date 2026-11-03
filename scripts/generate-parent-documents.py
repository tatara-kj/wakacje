"""Rebuild the parent pack with ReportLab and pypdf from the MK SPORT repository root."""
from io import BytesIO
import json, os
from pathlib import Path
from xml.sax.saxutils import escape
from pypdf import PdfReader, PdfWriter
from reportlab.pdfgen.canvas import Canvas
from reportlab.lib.pagesizes import A4
from reportlab.lib.colors import HexColor
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.platypus import Paragraph
from reportlab.lib.styles import ParagraphStyle

out = Path("public/images/dokumenty")
fonts = Path(os.environ.get("WINDIR", "C:/Windows")) / "Fonts"
for name, file in [("NormalPL","arial.ttf"), ("BoldPL","arialbd.ttf")]:
    pdfmetrics.registerFont(TTFont(name, str(fonts / file)))
items = []
def entry(file, title, english, instructions, translation):
    items.append(dict(file="/images/dokumenty/"+file+".pdf", titlePL=title, titleEN=english+" · PL", instructionsPL=instructions, instructionsEN=translation))

def card(i, start, end):
    file = "poronin-2027-karta-"+str(i)
    overlay = BytesIO()
    c = Canvas(overlay, pagesize=A4)
    c.setFillColor(HexColor("#173252"))
    c.setFont("BoldPL", 10)
    c.drawString(94, A4[1]-172, "×")
    c.drawString(183, A4[1]-262, start)
    c.drawString(273, A4[1]-262, end)
    c.drawString(95, A4[1]-303, "Weronika Inn, Suche 7A, 34-520 Poronin")
    c.save()
    original = PdfReader(out/"karta-kwalifikacyjna.pdf")
    original.pages[0].merge_page(PdfReader(overlay).pages[0])
    writer = PdfWriter()
    for page in original.pages: writer.add_page(page)
    writer.write(out/(file+".pdf"))
    entry(file, f"Karta kwalifikacyjna · Poronin {start[:2]}–{end}", f"Participant form · Poronin {start} – {end}",
          "START i PRO. Część I ma już termin i adres. Organizator datuje i podpisuje ją przed przekazaniem karty. Rodzic wypełnia i podpisuje część II. Sposób i termin zwrotu ustal z MK SPORT.",
          "For START and PRO. The organizer dates and signs section I before giving you the form. Complete and sign section II. Arrange a return date and method directly with MK SPORT.")

offer = json.loads(Path("content/offers/poronin-2027-start.json").read_text(encoding="utf8"))
pro = json.loads(Path("content/offers/poronin-2027-pro.json").read_text(encoding="utf8"))
def local_date(value): return ".".join(value.split("-")[::-1])
assert offer["terms"] == pro["terms"]
for i, term in enumerate(offer["terms"], 1):
    card(i, local_date(term["start"]), local_date(term["end"]))
entry("karta-kwalifikacyjna","Karta kwalifikacyjna · pozostałe wyjazdy","Participant form · other camps","Urzędowy wzór. Poproś organizatora o egzemplarz z uzupełnioną i podpisaną częścią I dla Twojego turnusu. Wypełnij i podpisz część II. Nie przesyłaj danych zdrowotnych przez formularz na stronie.","Ask for a copy with section I completed and signed for your session. Complete and sign section II. Keep health information out of the online registration form.")

def sheet(file, title, english, intro, blocks, instructions, translation, fields=()):
    c = Canvas(str(out/(file+".pdf")), pagesize=A4)
    c.setTitle(title+" | MK SPORT"); c.setAuthor("MK SPORT")
    width, height = A4
    c.setFillColor(HexColor("#173252")); c.rect(0,height-79,width,79,fill=1,stroke=0)
    c.setFillColor(HexColor("#ffffff")); c.setFont("BoldPL",18); c.drawString(46,height-47,"MK SPORT")
    c.setFont("NormalPL",10); c.drawRightString(width-46,height-46,"INFORMATOR DLA RODZICÓW   /   03.11.2026")
    y = height-120
    def para(s, font, size, color, leading):
        nonlocal y
        p = Paragraph(escape(s), ParagraphStyle("p",fontName=font,fontSize=size,leading=leading,textColor=HexColor(color)))
        _, h = p.wrap(width-92,700); p.drawOn(c,46,y-h); y-=h
    para(title,"BoldPL",24,"#173252",29); y-=10
    para(intro,"NormalPL",12,"#3b5568",18); y-=20
    for heading, body in blocks:
        para(heading,"BoldPL",13,"#086653",17); y-=4
        para(body,"NormalPL",11,"#19364b",16); y-=16
    for field in fields:
        para(field,"NormalPL",10,"#355167",14); y-=18
        c.setStrokeColor(HexColor("#8698a2")); c.line(46,y,width-46,y); y-=12
    assert y>72,(file,y)
    c.setStrokeColor(HexColor("#cddad9"));c.line(46,66,width-46,66)
    c.setFont("BoldPL",10);c.setFillColor(HexColor("#173252"));c.drawString(46,48,"MK SPORT Mateusz Kulig   |   693 298 634")
    c.setFont("NormalPL",10);c.drawString(46,32,"mksport.zgrupowania@gmail.com   ·   www.mk-sport.pl")
    c.save()
    entry(file,title,english,instructions,translation)

sheet("poronin-informator","Poronin 2027 · przed wyjazdem","Poronin 2027 · trip guide",
      "Zimowisko dla dzieci i młodzieży w wieku 8–17 lat. Oba pakiety mają tę samą bazę i terminy. Różnią się poziomem zajęć narciarskich.",
      [("Który pakiet wybrać?",f"START ({offer['pl']['price']}) — dla początkujących, zajęcia z instruktorem na wyciągu U Pyrnicki. PRO ({pro['pl']['price']}) — dla dobrze jeżdżących, doskonalenie jazdy na stoku w Małem Cichem."),
       ("Turnusy i nocleg"," lub ".join(local_date(t["start"])+" – "+local_date(t["end"]) for t in offer["terms"])+". Weronika Inn, Suche 7A, 34-520 Poronin. Pokoje 3–5-osobowe. Śniadanie, obiad i kolacja."),
       ("Dojazd i sprzęt","Wyjazd autokarem z Częstochowy. Oferta obejmuje sprzęt narciarski, karnety, instruktorów i NNW. Przed wyjazdem potwierdź z organizatorem godzinę i miejsce zbiórki oraz szczegóły polisy."),
       ("Co spakować","Kurtkę i spodnie na stok, dwie pary rękawiczek, warstwę termiczną, ciepłe skarpety i buty zimowe. Do zajęć poza stokiem przydadzą się buty sportowe, strój kąpielowy i ręcznik. Podpisz rzeczy dziecka."),
       ("Dokumenty i kontakt","Wybierz kartę dla właściwego turnusu. Po podpisaniu części I przez organizatora uzupełnij część rodzica. Zapisz numer MK SPORT w telefonie dziecka.")],
      "Dla rodzin z obu turnusów. Pobierz do przeczytania lub wydruku. Bez podpisu i odsyłania.","For both sessions. Read or print the guide. No signature or return needed.")
sheet("zasady-zgloszen","Zasady zgłoszeń i udziału","Applications and participation",
      "Od wyboru wyjazdu do potwierdzenia miejsca. Informacja dla rodzica lub opiekuna.",
      [("1. Wybierz wyjazd i termin","Na www.mk-sport.pl/zapisy wybierz obóz i turnus, podaj dane uczestnika oraz kontakt do opiekuna. Osobny przycisk na stronie Poronina pozwala jedynie poprosić o telefon."),
       ("2. Poczekaj na odpowiedź MK SPORT","Komunikat na stronie potwierdza wysłanie zgłoszenia. Dostępność miejsca ustalasz z organizatorem. Przed decyzją sprawdź cenę całkowitą, program, świadczenia w cenie, ubezpieczenie i warunki umowy dla konkretnego wyjazdu."),
       ("3. Płatność, zmiana lub rezygnacja","Przed wpłatą uzyskaj od MK SPORT warunki płatności i rezygnacji dla swojego turnusu. Zachowaj treść ustaleń. Aby zgłosić zmianę lub rezygnację, skontaktuj się z organizatorem i podaj wyjazd oraz turnus. Możesz skorzystać ze wzoru wiadomości przy zapisach."),
       ("4. Karta kwalifikacyjna","Po otrzymaniu karty z podpisem organizatora w części I rodzic wypełnia i podpisuje część II. Zapisz sposób i termin przekazania uzgodniony z organizatorem. Dane medyczne podaj w karcie, poza formularzem online."),
       ("5. Przed zbiórką","Potwierdź miejsce i godzinę odjazdu oraz odbioru. Jeśli po dziecko ma przyjść inna osoba, uzgodnij to z organizatorem i przygotuj upoważnienie.")],
       "Przeczytaj przed zgłoszeniem i wpłatą. Bez podpisu. Indywidualne warunki umowy otrzymasz od organizatora.","Read before applying or paying. No signature needed. Obtain the terms for your specific booking from the organizer.")
sheet("bezpieczenstwo-uczestnika","Zasady na obozie","Camp safety guide",
      "Przeczytaj z dzieckiem przed wyjazdem. Warto przećwiczyć, do kogo podejść, gdy potrzebuje pomocy.",
      [("W grupie","Przychodź na zbiórki i informuj wychowawcę, jeśli potrzebujesz przerwy. Zostań z grupą. Gdy stracisz ją z oczu, zwróć się do pracownika obiektu lub obsługi stoku."),
       ("Na stoku i w wodzie","Zaczynaj zajęcia po instruktażu. Zgłoś luźny but, źle dopasowany kask lub uszkodzony sprzęt. Korzystaj z wyznaczonych miejsc i stosuj się do wskazówek instruktora, wychowawcy i ratownika."),
       ("Gdy coś się dzieje","Powiedz wychowawcy o bólu, urazie, złym samopoczuciu lub sytuacji, w której ktoś przekracza Twoje granice. Możesz poprosić o rozmowę na osobności. Jeśli trudno Ci powiedzieć to pierwszej osobie, zwróć się do kierownika lub rodzica."),
       ("W pokoju i w drodze","Szanuj prywatność innych. Zapytaj przed robieniem zdjęć. Zostaw przejścia wolne i sprawdź z wychowawcą miejsce zbiórki. W autokarze zajmij wskazane miejsce i zapnij pas, gdy jest dostępny.")],
      "Do przeczytania z dzieckiem. Bez podpisu i odsyłania.","Read together before departure. No signature or return needed.")
sheet("odbior-dziecka","Upoważnienie do odbioru dziecka","Authorization for collection",
      "Wypełnij tylko wtedy, gdy dziecko ma odebrać wskazana przez Ciebie osoba. Wcześniej uzgodnij z organizatorem sposób przekazania dokumentu.",
      [("Oświadczenie rodzica lub opiekuna","Upoważniam wskazaną niżej osobę do jednorazowego odbioru mojego dziecka po zakończeniu podanego turnusu. Upoważnienie dotyczy wyłącznie tego odbioru.")],
      "Jeżeli dziecko odbiera inna osoba: uzgodnij odbiór z MK SPORT, wypełnij i podpisz formularz. Przekaż go zgodnie z ustaleniem.","If someone else will collect your child, agree the arrangements with MK SPORT, complete and sign this form, and return it as agreed.",
      ["Imię i nazwisko dziecka","Nazwa obozu i termin turnusu","Imię i nazwisko osoby upoważnionej do odbioru","Imię i nazwisko rodzica / opiekuna prawnego","Telefon kontaktowy rodzica / opiekuna","Miejscowość, data i czytelny podpis rodzica / opiekuna"])
sheet("zmiana-rezygnacja","Zmiana lub rezygnacja z wyjazdu","Changing or cancelling a trip",
      "Skorzystaj z odpowiedniego wzoru. Możesz skopiować treść do e-maila, uzupełnić ją swoimi danymi i wysłać do MK SPORT.",
      [("Prośba o zmianę","Proszę o zmianę zgłoszenia uczestnika [imię i nazwisko] na wyjazd [nazwa i termin]. Proponowana zmiana: [opisz]. Proszę o potwierdzenie dostępności i wskazanie ewentualnej różnicy w cenie przed zmianą."),
       ("Oświadczenie o rezygnacji","Rezygnuję z udziału uczestnika [imię i nazwisko] w wyjeździe [nazwa i termin]. Numer zgłoszenia lub umowy, jeśli został nadany: [numer]. Proszę o potwierdzenie otrzymania wiadomości i rozliczenie zgodnie z warunkami umowy i obowiązującymi przepisami."),
       ("Dane do odpowiedzi","Podaj swoje imię i nazwisko oraz telefon lub e-mail użyty przy zgłoszeniu. Zachowaj kopię wiadomości. Do rozpoznania sprawy nie wpisuj numeru PESEL ani danych medycznych dziecka.")],
       "Dla rodzica, który zmienia plan lub rezygnuje. Wybierz jeden wzór i prześlij wiadomość do MK SPORT. Samo pobranie niczego nie zmienia.","Choose the applicable sample and send the completed message to MK SPORT. Downloading the file does not change the booking.")
sheet("regulamin-serwisu","Korzystanie ze strony i formularzy","Website and form terms",
      "Serwis www.mk-sport.pl prowadzi MK SPORT Mateusz Kulig, ul. Księcia Leszka Białego 1, 42-202 Częstochowa. NIP 5741906452, REGON 241724487.",
      [("Dostępne usługi","Bezpłatnie przeglądasz oferty i pobierasz dokumenty. Formularz zgłoszeniowy służy do przekazania danych do organizatora. Formularz oddzwonienia służy do zamówienia kontaktu. Do korzystania ze strony nie potrzebujesz konta."),
       ("Wysłanie formularza","Użyj przeglądarki z włączonym JavaScriptem i połączeniem z internetem. Podaj prawdziwe dane, które masz prawo przekazać. Zabronione jest przesyłanie treści bezprawnych. Do czasu wysłania możesz poprawić dane albo zamknąć formularz."),
       ("Po wysłaniu","Strona wyświetla wynik wysyłki. Gdy widzisz błąd, sprawdź połączenie i spróbuj ponownie albo skontaktuj się z organizatorem. Potwierdzenie miejsca i warunki udziału ustalasz osobno z MK SPORT."),
       ("Prywatność","Informacje o danych i czasie ich przechowywania znajdziesz pod adresem www.mk-sport.pl/polityka-prywatnosci. Preferencje cookies zmienisz w stopce. Dane zdrowotne podawaj w karcie kwalifikacyjnej, poza formularzem online."),
       ("Problem ze stroną lub reklamacja usługi","Opisz, z której funkcji korzystasz, datę i treść błędu. Podaj adres do odpowiedzi. Zgłoszenie możesz wysłać e-mailem na adres poniżej lub pocztą na adres organizatora. Na zrzutach ekranu zasłoń dane dziecka.")],
       "Dla osób korzystających z formularzy. Do przeczytania lub zapisania. Bez podpisu i odsyłania.","For website users. Read or save for reference. No signature or return needed.")
Path("content/documents/main.json").write_text(json.dumps({"items":items}, ensure_ascii=False, indent=2)+"\n",encoding="utf8")
