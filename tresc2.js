/* Część IV–V: Challenger Sale (Dixon i Adamson) */
(function () {
  var A = window.ACADEMY;
  A.deckCount = 18;
  A.parts.push({
    name: 'Część IV — Challenger (Dixon i Adamson)',
    modules: [
      {
        n: '09',
        title: 'Challenger Sale: co pokazały badania',
        lede: 'Matthew Dixon i Brent Adamson zbadali tysiące handlowców B2B i znaleźli pięć profili. Jeden z nich odpowiadał za najwięcej wyników.',
        md: `*The Challenger Sale* (2011) powstała z badań CEB nad handlowcami sprzedającymi w modelu B2B. Autorzy szukali odpowiedzi na pytanie, dlaczego jedni osiągają wyniki w trudnych warunkach, a inni nie — przy podobnym produkcie i rynku.

## Pięć profili handlowca
| Profil | Cechy | Udział wśród najlepszych |
| Challenger | uczy, dopasowuje, przejmuje kontrolę | największy |
| Hard Worker | pracowitość, samodyscyplina | wysoki, ale nie dominujący |
| Lone Wolf | niezależność, sceptycyzm wobec procesu | średni |
| Reactive Problem Solver | reagowanie na zgłoszenia, obsługa | niski |
| Relationship Builder | budowanie relacji, ugodowość | najniższy |

Wynik, który zmienił sprzedaż B2B: **w złożonej sprzedaży relacja nie wystarcza**. W trudnych warunkach najlepsi nie byli najbardziej lubiani, a ci, którzy potrafili zmienić sposób myślenia klienta o jego własnym problemie.

## Trzy zachowania Challengera
1. **Teach** — dać klientowi wgląd, którego nie ma: nowy sposób liczenia kosztu, nowe kryterium porównania, niewygodny fakt o jego procesie.
2. **Tailor** — dopasować przekaz do roli i do firmy: inne liczby dla produkcji, inne dla finansów, inne dla zarządu.
3. **Take control** — prowadzić rozmowę o pieniądzach i decyzji, także wtedy, gdy klient próbuje ją odroczyć.

## Dlaczego to działa
Klient w B2B rzadko ma problem z brakiem informacji — ma problem z nadmiarem. Challenger nie dodaje kolejnej oferty do stosu; **zmienia kryterium, według którego stos jest sortowany**. Kiedy klient zaczyna liczyć inny koszt, podobne oferty przestają być porównywalne.

> Challenger nie wygrywa lepszą relacją ani lepszą ceną. Wygrywa tym, że jako jedyny powiedział klientowi coś, czego ten nie wiedział o własnej firmie.

! Uczciwa uwaga: badanie CEB bywa krytykowane za metodologię i za to, że „challengerowość” trudno zmierzyć. Traktuj model jako opis skutecznych zachowań, nie jako jedyną słuszną drogę.`,
        key: [
          'Pięć profili; w złożonej sprzedaży B2B relacja nie wystarcza do wygrywania.',
          'Trzy zachowania: teach, tailor, take control.',
          'Challenger zmienia kryterium porównania, nie dodaje kolejnej oferty.'
        ],
        quiz: {
          q: 'Na czym polega „teach” w modelu Challengera?',
          opts: ['Na szkoleniu klienta z obsługi produktu', 'Na daniu klientowi wglądu, którego nie ma — nowego sposobu liczenia lub kryterium', 'Na przekazaniu wiedzy o konkurencji', 'Na prezentacji firmy'],
          a: 1,
          why: 'Teach to wgląd w jego własną sytuację: nowy koszt, nowe ryzyko, nowe kryterium. Wiedza o produkcie nikogo nie zaskakuje — wgląd o kliencie tak.'
        }
      },
      {
        n: '10',
        title: 'Commercial teaching: sześć kroków',
        lede: 'Struktura rozmowy, która prowadzi klienta od „wszystko w porządku” do „tego nie widziałem”.',
        md: `Challenger nie improwizuje. Prowadzi rozmowę według sześciu kroków, w których każdy ma własne zadanie. Kolejność jest ważniejsza niż treść — bo buduje napięcie, które musi powstać, zanim pojawi się rozwiązanie.

## Krok 1 — Warmer (ocieplenie)
Krótkie, trafne odniesienie do sytuacji klienta. Nie komplement, a obserwacja: „firmy w waszej skali po trzecim oddziale zaczynają mieć problem z jednolitością obsługi”. Cel: pokazać, że nie jesteś kolejnym losowym telefonem.

## Krok 2 — Reframe (zmiana ramy)
Nowe spojrzenie na znany problem. „Nie tracicie pieniędzy na obsługę — tracicie na poprawkach, których nikt nie liczy.” Cel: podważyć założenie, z którym klient przyszedł.

## Krok 3 — Rational drowning (racjonalne przytłoczenie)
Liczby, które pokazują skalę. Bez przesady — trzy liczby, każde źródło. Cel: rozmiar problemu większy, niż klient myślał.

## Krok 4 — Emotional impact (wpływ emocjonalny)
Historia konkretnej firmy, która miała ten sam problem. Cel: klient widzi siebie w tej historii, a nie w tabeli.

## Krok 5 — A new way (nowy sposób)
Sposób myślenia, nie produkt. „Firmy, które to rozwiązują, robią trzy rzeczy inaczej”. Cel: klient chce wiedzieć, co to za trzy rzeczy.

## Krok 6 — Your solution (twoje rozwiązanie)
Dopiero tutaj pojawia się oferta — jako naturalna konsekwencja kroków 1–5.

## Co się psuje najczęściej
Handlowiec przeskakuje z kroku 1 do 6. Klient słyszy ofertę bez ramy i bez napięcia — i porównuje po cenie, bo nie ma innego kryterium.

| Krok | Zadanie | Sygnał, że się udało |
| 1 | ocieplenie | klient kiwa głową i dopowiada |
| 2 | reframe | „hmm, nigdy tak o tym nie myśleliśmy” |
| 3 | liczby | klient pyta o źródło |
| 4 | historia | klient pyta „i co zrobili?” |
| 5 | nowy sposób | „a jak to robią?” |
| 6 | rozwiązanie | klient sam pyta o warunki |

> Jeśli klient zapyta o cenę przed krokiem piątym, to nie znaczy, że jest gotowy. To znaczy, że nie zbudowałeś ramy.`,
        key: [
          'Sześć kroków: warmer, reframe, rational drowning, emotional impact, new way, your solution.',
          'Kolejność buduje napięcie, bez którego oferta jest porównywana po cenie.',
          'Przejście do rozwiązania dopiero po tym, jak klient sam zapyta „jak to robią”.'
        ],
        quiz: {
          q: 'Klient pyta o cenę po pierwszym kroku. Co to znaczy?',
          opts: ['Jest gotowy do zakupu', 'Nie zbudowałeś ramy — brakuje reframe i skali problemu', 'Trzeba dać rabat', 'Trzeba zmienić temat'],
          a: 1,
          why: 'Pytanie o cenę na starcie oznacza, że klient nie ma jeszcze innego kryterium niż cena. Wróć do kroku 2–3, zamiast negocjować.'
        }
      },
      {
        n: '11',
        title: 'Napięcie konstruktywne i przejmowanie kontroli',
        lede: 'Najtrudniejsza część modelu: jak prowadzić trudną rozmowę o pieniądzach bez agresji.',
        md: `Dwa elementy Challengera budzą najwięcej oporu: **constructive tension** (napięcie konstruktywne) i **take control** (przejmowanie kontroli). Oba są źle rozumiane jako „bycie twardym”. W istocie chodzi o coś innego: o **nieunikaniu trudnych tematów**.

## Napięcie konstruktywne
To różnica między twoim punktem widzenia a punktem widzenia klienta, wypowiedziana spokojnie i z szacunkiem. Bez napięcia nie ma zmiany myślenia; z napięciem destrukcyjnym nie ma relacji.

- Destrukcyjne: „myli się pan, to nie tak działa”.
- Konstruktywne: „większość firm w waszej skali zakłada, że to kwestia ceny. Z danych wynika, że to kwestia poprawek — i to one kosztują więcej”.

Różnica: pierwsze ocenia osobę, drugie podważa założenie.

## Take control — trzy sytuacje
1. **Klient chce odroczyć rozmowę o pieniądzach.** „Rozumiem. Zanim odłożymy temat, chcę mieć pewność, że liczby, które podałem, są dla pana wiarygodne — bo od tego zależy, czy ta rozmowa ma sens.”
2. **Klient żąda rabatu bez zmiany zakresu.** „Rabatu nie dam, bo to zawsze kończy się obniżeniem jakości. Mogę zmienić zakres albo terminy — co jest dla was ważniejsze?”
3. **Klient porównuje cię z tańszą ofertą.** „Porównajmy zakresy na jednej stronie. Jeśli okaże się, że jesteśmy drożsi za to samo, powiem to wprost.”

## Czego nie robić
- Nie podnoś głosu — napięcie to treść, nie ton.
- Nie używaj „musi pan” — to nie kontrola, a nacisk.
- Nie buduj napięcia wokół osoby klienta, tylko wokół jego założeń.

| Zachowanie | Kontrola czy nacisk |
| „Chcę mieć pewność, że liczby są wiarygodne” | kontrola |
| „Musi się pan zdecydować teraz” | nacisk |
| „Porównajmy zakresy” | kontrola |
| „Konkurencja pana oszuka” | nacisk |

> Kontrola w rozmowie to nie mówienie więcej. To nieuchodzenie od tematów, których klient woli nie poruszać.`,
        key: [
          'Napięcie konstruktywne podważa założenie klienta, nie osobę.',
          'Take control = nieuchodzenie od pieniędzy i decyzji, spokojnie i z uzasadnieniem.',
          'Kontrola to treść i struktura, nie ton i nacisk.'
        ],
        quiz: {
          q: 'Które zdanie jest napięciem konstruktywnym?',
          opts: ['„Myli się pan”', '„Większość firm zakłada, że to cena — dane pokazują, że kosztują poprawki”', '„Musi pan zdecydować teraz”', '„Konkurencja nie ma takiego serwisu”'],
          a: 1,
          why: 'To podważenie założenia, nie osoby, poparte danymi. Reszta to ocena, nacisk albo argument o konkurencji.'
        }
      },
      {
        n: '12',
        title: 'Challenger kontra SPIN — i granice modelu',
        lede: 'Kiedy używać którego modelu i czego Challenger nie naprawi.',
        md: `SPIN i Challenger nie są konkurencyjne — odpowiadają na różne stany klienta. SPIN zakłada, że problem istnieje, ale nie jest nazwany. Challenger zakłada, że klient problem zna, ale źle go rozumie.

## Kiedy który
| Sytuacja klienta | Model | Dlaczego |
| Wie, że ma problem, nie umie go nazwać | SPIN | pytania wydobywają i porządkują |
| Zna problem, ale nie widzi jego skali | Challenger (reframe + liczby) | trzeba zmienić ramę |
| Porównuje podobne oferty | Challenger | brak różnic = brak kryterium |
| Pierwszy kontakt, brak zaufania | SPIN + relacja | napięcie bez zaufania brzmi jak atak |
| Klient ma doradcę i proces zakupowy | SPIN + dane | potrzebne materiały do decyzji |

## Praktyczne połączenie
1. Otwarcie i krótka diagnoza pytaniami SPIN (2–3 pytania).
2. Reframe: jedna informacja, której klient nie ma.
3. Liczby: skala problemu.
4. Historia: jedna realizacja.
5. Pytania N: klient sam nazywa korzyść.
6. Domknięcie: konkretny krok.

## Granice modelu
- **Wymaga realnej wiedzy.** „Nauczanie” bez kompetencji brzmi jak arogancja i psuje zaufanie w jednej rozmowie.
- **Bywa manipulacyjny.** Jeśli wgląd służy tylko sprzedaży, a nie klientowi, prędzej czy później to wyjdzie.
- **Nie działa w relacji długoterminowej bez pokory.** Klient, który czuje się „pouczany” przy każdym kontakcie, zaczyna unikać rozmów.
- **Badania są kwestionowane.** Traktuj model jako zestaw zachowań, nie dogmat.

> Najlepszy handlowiec to nie Challenger i nie SPIN. To człowiek, który wie, w jakim stanie jest klient — i dobiera narzędzie do stanu, nie do własnego nawyku.

! Test przed użyciem reframe: czy to, co chcesz powiedzieć, jest prawdziwe i przydatne dla klienta, nawet gdyby nie kupił? Jeśli nie — to nie wgląd, a chwyt.`,
        key: [
          'SPIN wydobywa i porządkuje problem; Challenger zmienia jego ramę i skalę.',
          'Połączenie: krótka diagnoza → reframe → liczby → historia → pytania N → domknięcie.',
          'Challenger wymaga wiedzy i uczciwości; inaczej brzmi jak arogancja.'
        ],
        quiz: {
          q: 'Klient porównuje trzy podobne oferty i twierdzi, że są identyczne. Który model wybierasz?',
          opts: ['SPIN — wystarczą pytania', 'Challenger — potrzebna zmiana kryterium porównania', '7 kroków', 'Zasadę 3x'],
          a: 1,
          why: 'Brak widocznych różnic to dokładnie sytuacja, w której Challenger zmienia ramę. Pytania SPIN nie stworzą kryterium, którego klient nie ma.'
        }
      }
    ]
  });
})();

/* --- figury merytoryczne dopięte do modułów --- */
(function () {
  var A = window.ACADEMY;
  var MAP = {
    '09': ['img/his-czas.svg', 'Pięć epok sprzedaży.'],
    '10': ['img/his-teaching.svg', 'Sześć kroków commercial teaching.'],
    '12': ['img/his-spin.svg', 'SPIN czy Challenger — wybór ze stanu klienta.'],
  };
  A.parts.forEach(function (p) { p.modules.forEach(function (m) {
    var e = MAP[m.n]; if (!e) return;
    m.blocks = (m.blocks || []).concat([{ t: 'img', src: e[0], alt: e[1], cap: e[1] }]);
  }); });
})();
