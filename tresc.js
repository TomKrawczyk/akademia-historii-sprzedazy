window.ACADEMY = {
  id: 'historia',
  icon: '◆',
  kicker: 'Historia sprzedaży',
  title: 'Akademia Historii Sprzedaży',
  subtitle: 'Jak zmieniała się sprzedaż: od targu, przez AIDA i siedem kroków, po SPIN, zasadę 3x i Challenger Sale. Kurs o tym, skąd wzięły się metody, które dziś stosujesz — i dlaczego część z nich przestała działać.',
  chips: ['Ewolucja', '7 kroków', 'SPIN', 'Zasada 3x', 'Challenger'],
  stats: [{ b: '8', l: 'modułów' }, { b: '7', l: 'kroków sprzedaży' }, { b: '4', l: 'pytania SPIN' }],
  intro: [
    { t: 'p', v: 'Każda metoda sprzedaży powstała jako odpowiedź na konkretny problem swojej epoki. AIDA odpowiadała na pytanie, jak sprzedawać w gazecie. Siedem kroków porządkowało pracę handlowca w terenie. SPIN powstał, gdy okazało się, że duże zakupy B2B nie mieszczą się w prostym schemacie. Challenger — gdy klient zaczął przychodzić na spotkanie lepiej poinformowany niż sprzedawca.' },
    { t: 'p', v: 'Zrozumienie tej historii jest praktyczne: pozwala rozpoznać, którą metodę wybrać do jakiej sytuacji, zamiast stosować jedną ulubioną do wszystkiego.' }
  ],
  parts: [
    {
      name: 'Część I — Ewolucja',
      modules: [
        {
          n: '01',
          title: 'Od targu do call center',
          lede: 'Pięć epok sprzedaży i problem, na który odpowiadała każda z nich.',
          blocks: [
            { t: 'p', v: 'Sprzedaż jest starsza niż pieniądz. Przez tysiące lat handel opierał się na targu: bezpośredni kontakt, towar na stole, cena negocjowana twarzą w twarz. Przewaga należała do tego, kto lepiej znał towar i miał lepszą reputację.' },
            { t: 'tbl', head: ['Epoka', 'Dominująca forma', 'Kluczowa umiejętność'], rows: [
              ['Targ', 'kontakt bezpośredni, wymiana', 'znajomość towaru i targowanie'],
              ['Kupiec i podróż', 'reprezentant, sieć kontaktów', 'relacja i zaufanie'],
              ['Przemysł i katalog', 'sprzedaż masowa, listy, wysyłka', 'organizacja i zasięg'],
              ['Telefon i call center', 'sprzedaż zdalna, skrypt', 'odporność i powtarzalność'],
              ['Cyfrowa', 'e-commerce, social selling, CRM', 'dane, kontekst, personalizacja']
            ] },
            { t: 'p', v: 'Wraz z telefonem sprzedaż przestała być rozmową, a stała się procesem: skrypt, lista, statystyka. To był ogromny skok wydajności — i jednocześnie źródło schematyzmu, z którym do dziś walczymy.' },
            { t: 'psy', v: '<b>Stała zasada w każdej epoce:</b> sprzedaż wygrywa ten, kto zmniejsza niepewność klienta. Targ dawał możliwość dotknięcia towaru, katalog — opinię kupca, telefon — poczucie, że ktoś się tobą zajmuje, a cyfrowe narzędzia — dane i kontekst. Zmienia się narzędzie, nie potrzeba.' },
            { t: 'quote', v: 'Metody się zmieniają, zadanie nie: klient ma podjąć decyzję z mniejszym ryzykiem, niż zakładał.' }
          ],
          key: [
            'Każda epoka sprzedaży odpowiadała na inny problem dystrybucji.',
            'Telefon zamienił rozmowę w proces — wydajność wzrosła, personalizacja spadła.',
            'Niezmienne zadanie: zmniejszać niepewność klienta.'
          ],
          quiz: {
            q: 'Co było największym skokiem w wydajności sprzedaży w XX wieku?',
            opts: ['Wynalezienie reklamy', 'Telefon i organizacja pracy w listy oraz skrypty', 'Internet', 'Katalogi'],
            a: 1,
            why: 'Telefon pozwolił dotrzeć do setek osób dziennie według jednego schematu. Internet zmienił kanał, ale skok wydajności przyszedł wcześniej.'
          }
        },
        {
          n: '02',
          title: 'AIDA i klasyczne modele',
          lede: 'Pierwsze schematy sprzedaży i to, co z nich zostało do dziś.',
          blocks: [
            { t: 'p', v: 'AIDA to najstarszy i najtrwalszy model: <b>Attention, Interest, Desire, Action</b>. Powstał w reklamie i opisuje drogę od zwrócenia uwagi do działania. Do dziś jest podstawą większości nagłówków, maili i reklam.' },
            { t: 'h', v: 'Jak działa AIDA' },
            { t: 'tbl', head: ['Etap', 'Zadanie', 'Przykład w B2B'], rows: [
              ['Attention', 'zatrzymać na 3 sekundy', '„wasz rachunek za energię wzrósł o 40% w rok”'],
              ['Interest', 'pokazać, że to o nim', '„tak samo u trzech firm z tej samej branży”'],
              ['Desire', 'pokazać stan po zmianie', '„po instalacji koszt stały, nie zmienny”'],
              ['Action', 'jeden konkretny krok', '„rezerwuję czwartek 10:00?”']
            ] },
            { t: 'p', v: 'Obok AIDA funkcjonowały modele pięcio- i siedmiostopniowe, a w Polsce silnie zakorzenił się model sprzedaży telefonicznej z lat 90., oparty na skrypcie i presji czasu. Wiele osób do dziś utożsamia „profesjonalną sprzedaż” z tamtym stylem. To błąd: tamten styl działał, bo klient miał mniej informacji.' },
            { t: 'warn', v: '<b>Granica AIDA:</b> to model perswazji jednostronnej. Zakłada, że klient nie wie i trzeba go poprowadzić. W dzisiejszym B2B klient zwykle wie więcej o produkcie niż sprzedawca o jego firmie. Dlatego AIDA sprawdza się w komunikacji, ale nie wystarcza w rozmowie.' }
          ],
          key: [
            'AIDA opisuje drogę uwaga → zainteresowanie → pragnienie → działanie.',
            'Działa świetnie w komunikacji, słabo w rozmowie z poinformowanym klientem.',
            'Polski styl sprzedaży z lat 90. opierał się na przewadze informacyjnej, której już nie ma.'
          ],
          quiz: {
            q: 'Dlaczego AIDA nie wystarcza w dzisiejszej sprzedaży B2B?',
            opts: ['Jest za stara', 'Zakłada, że klient nie ma informacji, a dziś zwykle ma ich więcej niż sprzedawca', 'Nie ma etapu działania', 'Nie działa w reklamie'],
            a: 1,
            why: 'AIDA to model perswazji jednostronnej. Traci moc, gdy klient przychodzi na rozmowę z własnym researchem i porównaniem rynku.'
          }
        }
      ]
    },
    {
      name: 'Część II — Siedem kroków i SPIN',
      modules: [
        {
          n: '03',
          title: 'Siedem kroków sprzedaży',
          lede: 'Klasyczny model procesu — i to, co trzeba w nim zmienić dzisiaj.',
          blocks: [
            { t: 'p', v: 'Model siedmiu kroków porządkuje sprzedaż w sekwencję, w której każdy etap ma własny cel i własne narzędzie. To pierwszy model, który traktował sprzedaż jak proces, a nie talent.' },
            { t: 'tbl', head: ['Krok', 'Nazwa', 'Cel etapu'], rows: [
              ['1', 'Prospekcja', 'zbudować listę osób, które mają problem'],
              ['2', 'Przygotowanie', 'wiedzieć o kliencie więcej niż on sam o sobie'],
              ['3', 'Kontakt', 'zdobyć zgodę na rozmowę'],
              ['4', 'Diagnoza', 'nazwać problem i jego koszt'],
              ['5', 'Prezentacja', 'pokazać rozwiązanie w języku problemu'],
              ['6', 'Obiekcje i domknięcie', 'usunąć ryzyko i ustalić krok'],
              ['7', 'Opieka i rozwój', 'utrzymać klienta i sprzedać kolejny etap']
            ] },
            { t: 'h', v: 'Co trzeba zmienić dzisiaj' },
            { t: 'ul', v: [
              'krok 1 to nie „wszyscy w branży”, a firmy z widocznym sygnałem potrzeby',
              'krok 2 wymaga researchu w internecie, nie tylko wyciągu z bazy',
              'krok 4 musi być dłuższy niż krok 5 — dziś proporcja bywa odwrotna',
              'krok 7 jest najczęściej pomijany, a decyduje o wartości klienta w czasie'
            ] },
            { t: 'p', v: 'Największa wartość tego modelu nie leży w kolejności, a w rozdzieleniu etapów: każdy ma inny cel i inne mierniki. Handlowiec, który nie rozdziela diagnozy od prezentacji, ocenia siebie po liczbie rozmów, a nie po liczbie rozpoznanych problemów.' },
            { t: 'warn', v: '<b>Krok 7 to nie „obsługa posprzedażowa”.</b> To sprzedaż kolejnego etapu i źródło poleceń. W modelu siedmiu kroków to pełnoprawny etap, nie dodatek.' }
          ],
          key: [
            'Siedem kroków: prospekcja, przygotowanie, kontakt, diagnoza, prezentacja, domknięcie, opieka.',
            'Diagnoza powinna być dłuższa niż prezentacja.',
            'Etap siódmy to sprzedaż kolejnego etapu i polecenia, nie administracja.'
          ],
          quiz: {
            q: 'Który etap jest najczęściej pomijany, a decyduje o wartości klienta w czasie?',
            opts: ['Prospekcja', 'Przygotowanie', 'Opieka i rozwój', 'Prezentacja'],
            a: 2,
            why: 'Po podpisaniu umowy uwaga handlowca przenosi się na nowych klientów. Tymczasem to etap siódmy generuje kolejne zamówienia i polecenia.'
          }
        },
        {
          n: '04',
          title: 'SPIN: cztery rodzaje pytań',
          lede: 'Model, który zmienił sprzedaż B2B: pytania zamiast prezentacji.',
          blocks: [
            { t: 'p', v: 'SPIN powstał z badań nad dużymi transakcjami B2B (Rackham, lata 80.). Wniosek był zaskakujący: najlepsi sprzedawcy mówili mniej, a pytali więcej — i to w określonej kolejności. Cztery typy pytań tworzą sekwencję, która prowadzi klienta od sytuacji do świadomej potrzeby.' },
            { t: 'tbl', head: ['Typ', 'Pytanie', 'Cel'], rows: [
              ['<b>S</b> — Situation', '„jak dziś wygląda...?”', 'zbierać fakty, nie zgadywać'],
              ['<b>P</b> — Problem', '„co w tym nie działa?”', 'wydobyć trudność'],
              ['<b>I</b> — Implication', '„ile to kosztuje rocznie?”', 'powiększyć znaczenie problemu'],
              ['<b>N</b> — Need-payoff', '„co by to zmieniło, gdyby...?”', 'pozwolić klientowi powiedzieć korzyść własnymi słowami']
            ] },
            { t: 'p', v: 'Kluczowa jest kolejność i proporcja. Pytań S zadajesz najmniej — fakty można sprawdzić wcześniej. Pytań I i N zadajesz najwięcej, bo tam powstaje decyzja.' },
            { t: 'psy', v: '<b>Dlaczego pytania N działają:</b> kiedy klient sam wypowiada korzyść, nie musi jej już oceniać jako twojej propozycji. To jego zdanie, więc jego argument. Twoja prezentacja staje się potwierdzeniem czegoś, co już powiedział.' },
            { t: 'warn', v: '<b>Nie zadawaj pytań S, których odpowiedź jest w internecie.</b> „Ile macie pracowników?” po tym, jak klient widział, że czytałeś jego stronę, brzmi jak brak przygotowania. Służą do faktów, których nie ma w żadnym źródle.' }
          ],
          key: [
            'S zbiera fakty, P wydobywa problem, I powiększa jego koszt, N oddaje korzyść klientowi.',
            'Pytań S najmniej, pytań I i N najwięcej.',
            'Klient, który sam nazwał korzyść, nie musi być przekonywany.'
          ],
          quiz: {
            q: 'Który typ pytania pozwala klientowi samodzielnie nazwać korzyść?',
            opts: ['Sytuacyjne', 'Problemowe', 'Implikacji', 'Need-payoff'],
            a: 3,
            why: 'Need-payoff prowadzi do tego, że klient mówi, co zmiana da jemu. To najsilniejszy argument, bo wypowiedziany jego słowami.'
          }
        },
        {
          n: '05',
          title: 'SPIN w praktyce B2B',
          lede: 'Gotowe pytania do rozmowy o fotowoltaice, magazynach energii i usługach dla firm.',
          blocks: [
            { t: 'p', v: 'SPIN jest łatwy do zrozumienia i trudny do wykonania, bo wymaga powstrzymania się od prezentacji. Poniżej konkretne pytania w układzie czterech etapów — do adaptacji na własną branżę.' },
            { t: 'h', v: 'Fotowoltaika i magazyny energii (B2B)' },
            { t: 'ul', v: [
              '<b>S:</b> „Jak wygląda u was struktura zużycia — bardziej dzień czy wieczór?”',
              '<b>P:</b> „Co was w rozliczeniu energii najbardziej zaskakuje?”',
              '<b>I:</b> „Jeśli rachunek rośnie 10% rocznie, to przez pięć lat to dodatkowe 200 tysięcy. Planujecie to w budżecie?”',
              '<b>N:</b> „Gdyby koszt energii był stały i przewidywalny, co by to zmieniło w planowaniu produkcji?”'
            ] },
            { t: 'h', v: 'Usługi i sprzedaż abonamentowa' },
            { t: 'ul', v: [
              '<b>S:</b> „Kto dziś odpowiada za ten obszar i ile osób to obsługuje?”',
              '<b>P:</b> „Co się dzieje, gdy ta osoba jest na urlopie?”',
              '<b>I:</b> „Ile razy w kwartale coś z tego powodu stanęło? Ile to kosztowało?”',
              '<b>N:</b> „Gdyby ten obszar był zabezpieczony niezależnie od urlopów, co byście zyskali?”'
            ] },
            { t: 'scene', title: 'Scenka: pytanie I, które zmienia rozmowę', lines: [
              { who: 'Handlowiec', cls: 'c', text: 'Ile dni w roku zdarza się przestój z powodu zasilania?' },
              { who: 'Klient', cls: 'k', text: 'Może trzy, cztery.' },
              { who: 'Handlowiec', cls: 'c', text: 'A ile kosztuje jeden dzień przestoju w produkcji?' },
              { who: 'Klient', cls: 'k', text: 'Około 40 tysięcy.' },
              { who: 'Handlowiec', cls: 'c', text: 'Czyli 120–160 tysięcy rocznie. To więcej niż koszt magazynu.' }
            ], note: 'Handlowiec nie powiedział nic o produkcie. Klient sam policzył koszt problemu.' },
            { t: 'warn', v: '<b>Nie zadawaj pytań I w formie straszenia.</b> „A wie pan, ile pan traci?!” brzmi jak sprzedaż ubezpieczeń. Pytaj spokojnie, pozwól policzyć i nie komentuj z satysfakcją.' }
          ],
          key: [
            'Pytania układaj w sekwencji S → P → I → N.',
            'Pytanie o koszt problemu jest najsilniejszym narzędziem w B2B.',
            'Nie komentuj z satysfakcją — pozwól klientowi samemu policzyć.'
          ],
          quiz: {
            q: 'Klient mówi, że przestój kosztuje 40 tys. dziennie i zdarza się 4 razy w roku. Co to jest?',
            opts: ['Pytanie sytuacyjne', 'Wynik pytania implikacji — koszt problemu 160 tys. rocznie', 'Pytanie need-payoff', 'Obiekcja'],
            a: 1,
            why: 'To efekt pytania I: problem został przeliczony na pieniądze. Od tego momentu każda oferta jest porównywana z 160 tysiącami, nie z zerem.'
          }
        }
      ]
    },
    {
      name: 'Część III — Nowoczesne metody',
      modules: [
        {
          n: '06',
          title: 'Zasada 3x',
          lede: 'Trzy powtórzenia, trzy kontakty, trzy potwierdzenia — jak działa zasada trzech w sprzedaży.',
          blocks: [
            { t: 'p', v: 'W materiale źródłowym pozycja występuje jako <b>3x</b>. W praktyce szkoleniowej funkcjonuje ona w trzech wariantach, które warto rozdzielić, bo dotyczą różnych momentów rozmowy. Poniżej wszystkie trzy — wybierz ten, który pasuje do twojego procesu.' },
            { t: 'h', v: 'Wariant 1: trzy kontakty' },
            { t: 'p', v: 'Większość decyzji nie zapada po pierwszym kontakcie. Trzy dotknięcia (rozmowa, mail z wartością, telefon z konkretnym pytaniem) to minimum, żeby klient w ogóle zapamiętał ofertę. Więcej niż pięć bez nowej wartości to już nachalność.' },
            { t: 'h', v: 'Wariant 2: trzy potwierdzenia' },
            { t: 'p', v: 'Przed domknięciem warto trzy razy usłyszeć „tak” w małych sprawach: „zgadza się, że koszt rośnie?”, „czyli priorytetem jest pewność zasilania?”, „ten termin jest realny?”. Trzy małe zgody budują nawyk zgody i sprawdzają, czy rozmowa naprawdę zmierza w dobrym kierunku.' },
            { t: 'h', v: 'Wariant 3: trzy powtórzenia kluczowego przekazu' },
            { t: 'p', v: 'Jeden argument powtórzony trzy razy w różnych formach (liczba, historia, porównanie) zapada w pamięć mocniej niż trzy różne argumenty wypowiedziane raz. Uwaga: powtórzenie nie może być dosłowne, bo brzmi jak nagranie.' },
            { t: 'tbl', head: ['Wariant', 'Kiedy używać', 'Ryzyko'], rows: [
              ['3 kontakty', 'follow-up po pierwszej rozmowie', 'za dużo kontaktów bez wartości = spam'],
              ['3 potwierdzenia', 'przed domknięciem', 'sztuczne pytania brzmią jak technika'],
              ['3 powtórzenia', 'jeden kluczowy argument w rozmowie', 'dosłowne powtórzenie irytuje']
            ] },
            { t: 'quote', v: 'Zasada trzech nie jest trickiem. Jest przypomnieniem, że jedna wzmianka to za mało, żeby cokolwiek zostało zapamiętane.' }
          ],
          key: [
            'Zasada 3x ma trzy warianty: trzy kontakty, trzy potwierdzenia, trzy powtórzenia przekazu.',
            'Każdy wariant działa w innym momencie rozmowy.',
            'Powtórzenie musi być w innej formie, nie dosłowne.'
          ],
          quiz: {
            q: 'Który wariant zasady 3x stosujesz przed domknięciem rozmowy?',
            opts: ['Trzy kontakty', 'Trzy małe potwierdzenia', 'Trzy powtórzenia ceny', 'Trzy oferty'],
            a: 1,
            why: 'Trzy małe zgody budują rytm i sprawdzają, czy klient zgadza się z przesłankami. Trzy kontakty to etap follow-up, nie moment domknięcia.'
          }
        },
        {
          n: '07',
          title: 'Challenger Sale: uczyć, dopasować, przejąć kontrolę',
          lede: 'Najbardziej wpływowy model ostatniej dekady i jego cena.',
          blocks: [
            { t: 'p', v: 'Badania Challenger Sale (CEB, 2011) pokazały coś niewygodnego: w złożonej sprzedaży B2B najlepsi nie są ani najbardziej relacyjni, ani najbardziej pracowici. Są tymi, którzy <b>zmieniają sposób myślenia klienta</b>. Model opisuje trzy zachowania.' },
            { t: 'tbl', head: ['Element', 'Co znaczy', 'Przykład'], rows: [
              ['<b>Teach</b>', 'dać wgląd, którego klient nie ma', '„wasz koszt to nie energia, to szczyt poboru”'],
              ['<b>Tailor</b>', 'dopasować przekaz do roli i firmy', 'inne liczby dla produkcji, inne dla zarządu'],
              ['<b>Take control</b>', 'prowadzić rozmowę o pieniądzach i decyzji', '„to nie jest temat na później, bo termin dotacji mija w marcu”']
            ] },
            { t: 'p', v: 'Challenger jest szczególnie skuteczny tam, gdzie klient ma wiele opcji i nie widzi różnic. Wtedy wartość nie leży w produkcie, a w nowym sposobie patrzenia na problem.' },
            { t: 'warn', v: '<b>Cena Challengera:</b> wymaga realnej wiedzy eksperckiej. „Nauczanie” bez kompetencji brzmi jak arogancja. Drugie ryzyko: „take control” łatwo zamienia się w nacisk, który psuje relację długoterminową.' },
            { t: 'h', v: 'Jak to pogodzić z SPIN' },
            { t: 'p', v: 'SPIN diagnozuje, Challenger konfrontuje. W praktyce: pytaniami SPIN odkrywasz problem, potem wprowadzasz wgląd („u większości firm w tej branży prawdziwy koszt to nie energia, a moc zamówiona”), a następnie wracasz do pytań N, żeby klient sam ocenił korzyść. Kolejność: diagnoza → wgląd → korzyść → decyzja.' },
            { t: 'quote', v: 'Klient nie potrzebuje kolejnej oferty. Potrzebuje kogoś, kto powie mu coś, czego nie wiedział, i zrobi to w jego interesie.' }
          ],
          key: [
            'Challenger: teach, tailor, take control.',
            'Działa tam, gdzie klient nie widzi różnic między ofertami.',
            'Wymaga realnej wiedzy — bez niej „nauczanie” brzmi jak arogancja.'
          ],
          quiz: {
            q: 'Klient porównuje trzy podobne oferty i nie widzi różnic. Który ruch jest challengerowy?',
            opts: ['Obniżyć cenę', 'Pokazać wgląd: prawdziwy koszt to nie cena, a moc zamówiona i przestoje', 'Wysłać kolejną ofertę', 'Poprosić o spotkanie z prezesem'],
            a: 1,
            why: 'Challenger zmienia kryterium porównania. Kiedy klient zaczyna liczyć inny koszt, podobne oferty przestają być porównywalne.'
          }
        },
        {
          n: '08',
          title: 'Który model kiedy — i twój skrypt',
          lede: 'Mapa dopasowania metod do sytuacji plus szkielet własnego skryptu, który łączy je w całość.',
          blocks: [
            { t: 'p', v: 'Modele nie konkurują. Każdy odpowiada na inną sytuację zakupową: inny poziom ryzyka, inną liczbę decydentów, inną wiedzę klienta.' },
            { t: 'tbl', head: ['Sytuacja', 'Model', 'Dlaczego'], rows: [
              ['Mały zakup, krótka decyzja', 'AIDA / 7 kroków skrócone', 'szybkość i prostota'],
              ['Zakup złożony, klient świadomy problemu', 'SPIN', 'diagnoza i koszt problemu'],
              ['Wiele podobnych ofert, brak różnic', 'Challenger', 'zmiana kryterium porównania'],
              ['Klient nie wie, że ma problem', 'Challenger + SPIN', 'najpierw wgląd, potem diagnoza'],
              ['Klient niezdecydowany, dużo obaw', 'SPIN + 3 potwierdzenia', 'rytm zgód i bezpieczeństwo'],
              ['Po sprzedaży', '7 kroków, etap 7', 'rozwój i polecenia']
            ] },
            { t: 'h', v: 'Szkielet własnego skryptu' },
            { t: 'ol', v: [
              '<b>Kontekst</b> — jedna obserwacja o kliencie (AIDA: attention)',
              '<b>Zgoda</b> — prośba o 3 minuty',
              '<b>Diagnoza</b> — 2 pytania S, 2 P (SPIN)',
              '<b>Wgląd</b> — jedna informacja, której klient nie ma (Challenger: teach)',
              '<b>Implikacja</b> — pytanie o koszt problemu (SPIN: I)',
              '<b>Korzyść jego słowami</b> — pytanie N',
              '<b>Dowód</b> — referencja lub liczba',
              '<b>Domknięcie</b> — dwa terminy do wyboru',
              '<b>Protokół</b> — mail z ustaleniami w 24 godziny'
            ] },
            { t: 'warn', v: '<b>Nie buduj skryptu z gotowych zdań.</b> Skrypt zdań brzmi jak skrypt. Zbuduj szkielet dziewięciu punktów i zapisz tylko dwa zdania na sztywno: pierwsze (otwarcie) i pytanie o koszt problemu. Reszta ma być rozmową.' },
            { t: 'p', v: 'Ostatnia myśl: znajomość historii sprzedaży ma wartość tylko wtedy, gdy pomaga wybrać metodę. Handlowiec, który zna wszystkie modele i stosuje jeden, jest w tym samym miejscu, w którym był przed szkoleniem. Wybór jest umiejętnością.' }
          ],
          key: [
            'Model dobierasz do sytuacji zakupowej, nie do własnych preferencji.',
            'SPIN diagnozuje, Challenger konfrontuje — najlepiej razem.',
            'Skrypt to szkielet dziewięciu punktów, nie dziewięć gotowych zdań.'
          ],
          quiz: {
            q: 'Klient porównuje oferty i twierdzi, że wszystkie są takie same. Jaki model wybierasz jako pierwszy?',
            opts: ['AIDA', 'Challenger — zmiana kryterium porównania', '7 kroków', 'Zasada 3x'],
            a: 1,
            why: 'Brak widocznych różnic to dokładnie sytuacja, w której Challenger zmienia kryterium. Dopiero potem SPIN pozwala osadzić nowe kryterium w jego potrzebie.'
          }
        }
      ]
    }
  ]
};
