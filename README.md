# Jotbix

Polsko-angielska aplikacja do pracy z notatkami, czatem, arkuszami, finansami i celami. Zawiera instalowalną aplikację internetową, serwer kont i panel właściciela. Model Qwen3 działa w przeglądarce przez WebLLM lub wllama. Pierwsze użycie modelu wymaga pobrania jego plików. Proste polecenia i obliczenia wykonuje kod aplikacji.

## Umieszczenie źródeł na GitHubie

1. Rozpakuj Jotbix-GitHub.zip. W głównym folderze projektu powinny być widoczne pliki package.json i README.md.
2. W GitHub Desktop wybierz File → Add local repository i wskaż ten folder. Jeżeli pojawi się opcja utworzenia repozytorium, użyj jej w tym samym folderze. Zachowaj ukryte pliki, w tym .openai/hosting.json.
3. Sprawdź listę plików, utwórz pierwszy commit i wybierz Publish repository. Dla projektu komercyjnego zalecane jest prywatne repozytorium.
4. Przechowuj kody Premium, dane klientów, pliki .dev.vars i sekrety serwera oddzielnie. W repozytorium nie umieszczaj żadnego pliku z kodami, nawet jako załącznika do wydania.

Wysłanie źródeł do repozytorium nie zmienia działającej aplikacji. GitHub Pages obsługuje statyczne pliki. Konta, szyfrowanie i jednorazowe kody wymagają serwera. Archiwum zawiera źródła i materiały graficzne, bez kopii bazy, modeli czy sekretów środowiska produkcyjnego.

## Panel właściciela

Na istniejącej stronie wybierz „Zaloguj się przez ChatGPT” na koncie właściciela. Profil lokalny o takim samym adresie kontaktowym nie ma tych uprawnień. Panel właściciela w menu zawiera limity, plany, weryfikację kodów, obsługę zgłoszeń odzyskania konta i komunikaty.

Wypełnij pola komunikatu PL i EN, ustaw czas i wybierz „Opublikuj w aplikacji”. Jedno puste pole przejmuje treść drugiego. Zalogowani użytkownicy widzą baner w otwartej aplikacji, zwykle w ciągu 45 sekund. Możesz go wycofać. Baner nie wysyła poczty ani powiadomień na wyłączone urządzenie.

## Premium i sklep

Jedyny link zakupowy prowadzi do [sklepu Jotbix na Payhip](https://payhip.com/JotbixAibuypremium). Cena w interfejsie i reklamie to 99 PLN jednorazowo. Grafika okładki jest w marketing/Jotbix-Premium-Payhip.png.

- Otwórz edycję produktu w Payhip. W Advanced Options przejdź do ustawień kluczy licencyjnych i wybierz From a list. Dopisuj nowe klucze w osobnych wierszach. Zachowaj dotychczasowe klucze. Nie udostępniaj klientowi całego pliku.
- Włącz Limit the number of products sold. Skontroluj, czy pozostały limit odpowiada liczbie niewydanych kodów. [Instrukcja Payhip](https://help.payhip.com/article/317-software-license-keys-new).
- Po opłaceniu zakupu klient odbiera kod przy zamówieniu. Może go podać przy logowaniu, rejestracji lub w Mój profil → Jotbix Premium → Aktywuj. Jeden kod działa na jednym koncie.
- Panel weryfikuje aktywacje w Jotbix. Kod sprzedany i jeszcze niewykorzystany może wyglądać na wolny. Payhip i Jotbix nie synchronizują stanu sprzedaży ani zwrotów przez API. W razie zwrotu sprawdź ręcznie oba systemy.
- Pomoc ogólna działa pod adresem jotbixhelp@gmail.com, pytania o Premium pod jotbixpremium@gmail.com, a sprawy reklamowe pod jotbixadvertisement@gmail.com.

## Prywatność i kopie

Treść dokumentów, profili, czatów, zapisów finansowych, arkuszy, tożsamości lokalnej oraz komunikatu jest szyfrowana na serwerze za pomocą AES-GCM. Hasła są weryfikowane przez PBKDF2 z osobną solą i HMAC. Indeks e-maila i loginu jest kluczowany. Stare loginy przechodzą migrację przy użyciu konta i partiami przy odczycie konta właściciela. Dawne dokumenty są migrowane przy odczycie.

Serwer ma możliwość odszyfrowania danych. Metadane, w tym identyfikatory, znacznik czasu, liczniki i stan planu, są używane przez bazę. Starsze grafiki w R2 i eksportowane przez użytkownika jawne pliki nie są objęte tym mechanizmem. Samo podanie e-maila nie dowodzi własności konta. Weryfikuj zgłoszenia i wysyłaj kody resetu tylko na adres przypisany do konta.

W Mój profil → Eksport moich danych domyślnie powstaje zaszyfrowany plik .jbx z osobnym hasłem. Aby lokalnie odczytać JSON, wybierz „Odszyfruj” w tym samym oknie. Odczyt nie nadpisuje danych użytkownika. Hasła kopii nie da się odzyskać. Opcja „Jawny JSON” zapisuje czytelną kopię.

## Sprawdzenie projektu

Użyj Node.js 24 i npm w katalogu głównym. Komendy testowe korzystają z lokalnego SQLite w pamięci, testowych tożsamości i fikcyjnych danych.

```sh
npm ci
node --import tsx --test tests/*.test.mjs
npx tsc --noEmit
npm run build
```

## Własny serwer

Projekt używa React, vinext, Cloudflare Workers, D1 i R2. Pliki konfiguracyjne zawierają lokalne identyfikatory zastępcze. Odrębne wdrożenie wymaga utworzenia własnej bazy D1 z powiązaniem DB i zasobnika R2 z powiązaniem BUCKET, podania ich konfiguracji w środowisku Workers, uruchomienia migracji z drizzle w kolejności 0000–0004 i włączenia HTTPS. Przed aktualizacją istniejącej bazy utwórz kopię, a następnie uruchom tylko nowe migracje.

| Sekret serwera | Znaczenie |
| --- | --- |
| JB_STORAGE_KEY | 32 losowe bajty zapisane jako Base64 dla nowej instalacji. Zabezpiecz kopię klucza. Zmiana klucza bez migracji uniemożliwi odczyt danych i logowanie. |
| JB_LOCAL_ADMIN | Opcjonalny wewnętrzny identyfikator zweryfikowanego konta lokalnego z jb_users.id na własnym serwerze. Ustaw po rejestracji właściciela. |
| JB_PREMIUM_0 … JB_PREMIUM_7 | Opcjonalne tablice JSON skrótów SHA-256, po 50 w grupie. Wejście to pojedynczy kod wielkimi literami bez separatorów i końca wiersza. Wynik to 64 małe znaki szesnastkowe. |
| JB_PASSES | Opcjonalna tablica JSON skrótów czterech kodów miejsc Ultra. Żadne z tych miejsc nie nadaje uprawnień administratora. |
| JB_SITES_IDENTITY oraz JB_OWNER | Wyłącznie dla zaufanego hostingu z uwierzytelnianiem platformowym. Na własnym serwerze zostaw obie wartości nieustawione. Nie ufaj nagłówkom tożsamości od klienta. |

Na osobnej instalacji użyj osobnej puli kodów. Przenosząc działający sklep, przenieś bezpiecznie wszystkie sekrety i historię aktywacji wraz z bazą. Równoległe bazy bez synchronizacji pozwoliłyby użyć tego samego kodu po raz drugi.
