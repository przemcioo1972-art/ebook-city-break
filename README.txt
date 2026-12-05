STRONA SPRZEDAŻOWA — SAMODZIELNY CITY BREAK W EUROPIE

Zawartość:
- index.html — kompletna strona sprzedażowa (PL)
- styles.css — responsywny projekt i animacje
- script.js — menu mobilne, animacje wejścia i obsługa przycisku zakupu
- config.js — konfiguracja ceny i linku do płatności
- assets/ — grafiki strony i podgląd okładki

PODGLĄD LOKALNY
Otwórz index.html w przeglądarce. Strona nie wymaga instalowania frameworka ani kompilacji.

PODŁĄCZENIE SPRZEDAŻY
1. Utwórz produkt na Naffy, Easycart lub innej platformie, która obsługuje płatność i automatyczne dostarczenie pliku.
2. Prześlij pełny PDF wyłącznie do panelu platformy sprzedażowej. Nie umieszczaj pełnego pliku PDF w katalogu strony.
3. Skopiuj adres checkoutu produktu.
4. Otwórz config.js i wpisz:
   checkoutUrl: "https://...",
   priceLabel: "29 zł"
   (przykładowa cena jest wyłącznie przykładem — ustaw cenę zgodną z własną ofertą).
5. Zapisz plik i ponownie opublikuj stronę.

PUBLIKACJA NETLIFY
- Prześlij cały folder city-break-landing do Netlify (manual deploy) lub połącz repozytorium GitHub.
- Katalog publikacji to katalog główny projektu.
- Nie jest wymagany build command.

PRZED PUBLIKACJĄ UZUPEŁNIJ
- cenę i link do checkoutu w config.js;
- nazwę i dane sprzedawcy;
- adres e-mail do kontaktu;
- regulamin, politykę prywatności, informacje o dostawie treści cyfrowej, reklamacjach i prawie odstąpienia od umowy;
- zasady uzyskania zgody na rozpoczęcie dostarczania treści cyfrowej przed upływem terminu odstąpienia — zgodnie z aktualnymi przepisami i konfiguracją platformy.

OGRANICZENIA / UCZCIWE INFORMACJE
- Strona jest demonstracją sprzedażową. Nie jest podłączona do płatności, nie zbiera danych klientów i nie udaje zrealizowanego zakupu.
- Pełny PDF nie znajduje się w katalogu strony. Okładka jest tylko obrazem podglądowym.
- Sekcja opinii została pominięta, ponieważ nie przekazano autentycznych opinii klientów.
- Nie otrzymałem zrzutu ekranu z Pinteresta; styl jest autorski, oparty na ciepłej palecie kremu, granatu i terakoty oraz redakcyjnej typografii.
- Dane sprzedawcy i dokumenty prawne są polami do uzupełnienia, nie gotową poradą prawną.
