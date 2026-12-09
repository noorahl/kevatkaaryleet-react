# Kevätkääryle

## Ryhmän jäsenet

Noora Lappi,
Unna Haitto,
Maisa Liimatta

## Sovelluksen idea

Projektissa tehtiin kiinalaiselle ravintolaketjulle verkkosivusto, jonka kautta voi tilata ruokaa kotiin.

Asiakkaat voivat tarkastella ravintolan ruokalistaa, yhteystietoja sekä tiedotteita ja kampanjoita. Ruokaa voi tilata rekisteröityneenä käyttäjänä tai ilman rekisteröitymistä, ja tilauksen etenemistä voi seurata tilausnumeron avulla. Kirjautuneena käyttäjänä voi muokata omia yhteystietojaan ja lisätä suosikkiruokia.

Ylläpitäjille on oma hallintasivusto, jossa voidaan hallita ruokalistaa, tiedotteita, kampanjoita ja ravintoloiden yhteystietoja.

Kohderyhmänä ovat kaikki, jotka pitävät kiinalaisesta ruoasta ja haluavat tilata ruokaa helposti kotiin.

## Asennusohjeet

### 1. Kloonaa projekti

git clone https://github.com/noorahl/kevatkaaryleet.git
cd kevatkaaryleet

### 2. Asenna riippuvuudet

npm install

### 3. Tietokanta asennus

Aja tietokantaan kaikki database-kansiossa olevat SQL-tiedostot.

Luo .env tiedosto jossa ovat tiedot:
DB_HOST=localhost
DB_USER=myusername # Laita tietokannan käyttäjätunnus
DB_PASSWORD=mypassword # Laita tietokannan käyttäjän salasana
DB_NAME=database # Laita tietokannan nimi

DB_PORT=3306
JWT_SECRET=AajXzOdrpmvp8lgFDpyb # Laita oma jwt secret salaus

### 4. Käynnistä palvelin

npm run dev

## Toiminnallisuus

## Sovelluksen testaus: Asiakas näkymä

osoite?

### Ravintolan toimipaikan vaihtaminen

1. Paina valikon vasemmassa yläkulmassa olevaa toimipaikan nimeä.
2. Valitse avautuvasta valikosta haluamasi toimipaikka.

### Ruokalista

1. Paina valikosta menu painiketta.
2. Voit selata sivua alaspäin nähdäksesi koko ruokalistan tai vaihtoehtoisesti painaa eri ruokakategorijoita:
3. Painamalla Alkuruuat painiketta näet alkuruuat.
4. Painamalla Pääruuat painiketta näet pääruuat.
5. Painamalla Jälkiruuat painiketta näet jälkiruuat.
6. Painamalla Juomat painiketta näet juomat.

### Yhteystiedot

1. Painamalla valikosta Koti painiketta voit tarkastella valitun toimipainkan yhteytietoja ja sijainnin kartalta.
2. Painamalla valikosta Yhteystiedot painiketta voit tarkastella kaikkien ravintoloiden yhteystietoja.

### Kampanjat ja tiedotteet

1. Painamalla valikosta Koti painiketta voit tarkastella ajankohtaisia kampanjoita ja tiedotteita.

### Rekisteröityminen

1. Paina valikon oikeasta yläkulmasta Kirjaudu sisään painiketta.
2. Paina Rekisteröidy painiketta.
3. Kirjoita haluamasi käyttäjänimi, sähköposti ja salasana.
4. Paina Rekisteröidy painiketta ja sinut ohjataan automaattisesti käyttäjän omille sivuille.

### Kirjautuminen

1. Paina valikon oikeasta yläkulmasta Kirjaudu sisään painiketta.
2. Syötä käyttäjänimesi ja salasanasi.
3. Paina Kirjaudu painiketta

### Ruuan tilaaminen

1. Paina valikosta menu painiketta.
2. Paina haluamasi ruuan vasemmasta alakulmasta +-painiketta ja lisää haluamasi määrä ruoka-annoksia tilaukseen.
3. Paina valikon oikeasta yläkulmasta ostoskärry painiketta.
4. Täytä yhteystiedot ja valitse maksutapa.
5. Paina Maksa ja tilaa painiketta

### Tilauksen seuranta

1. Paina valikosta Seuraa tilausta painiketta.
2. Syötä saamasi tilausnumero tilausnumero kenttään ja voit seurata tilauksen etenemistä.

### Käyttäjätietojen muokkaus

1. Ollessasi valmiiksi kirjautuneena sisään paina valikon oikeasta yläkulmasta käyttäjätunnustasi tai vaihtoehtoisesti kirjaudu sisään.
2. Paina vasemmalta sivupalkista Muokkaa tietoja painiketta.
3. Näkymässä on kolme eri painiketta: Tilitiedot, Yhteystiedot ja Osoite.
4. Muokkaa haluamiasia tietoja ja paina lopuksi Muuta tietoja painiketta.

### Ruokien lisääminen suosikkeihin

1. Paina valikosta menu painiketta.
2. Kirjautuneena käyttäjänä voit lisätä ruokia suosikkeihin painamalla ruuan vasemmasta yläkulmasta tähdestä.
3. Suosikkiruokiasi voit tarkastella Menu näkymän suosikkiruoat painikkeesta tai käyttäjän omilta sivuilta sivupalkin Suosikkiruoat painikkeesta.

## Sovelluksen testaus: Ylläpito näkymä

osoite?

### Kirjautuminen

1. Syötä käyttäjänimeksi ja salasanaksi valmiiksi annetut tunnukset.
2. Paina Kirjaudu painiketta

### Ruokalistan muokkaus

1. Paina sivupalkista Ruokalista painiketta
2. Valitse yläpalkista haluamasi kategoria: Alkupalat, Pääruuat, Jälkiruuat ja Juomat.
3. Poista ruoka painamalla roskakorikuvaketta.
4. Muokkaa ruuan tietoja painamalla kynäkuvaketta: Muokkaa haluamiasi tietoja ja paina Julkaise painiketta.

### Lisää ruokalistaan

1. Paina sivupalkista Lisää ruokalistaan painiketta.
2. Täytä tiedot ja paina Julkaise painiketta.

### Kampanjat

1. Paina sivupalkista Kampanjat painiketta.
2. Poista kampanja painamalla roskakorikuvaketta.

### Lisää kampanja

1. Paina sivupalkista Lisää kampanja painiketta.
2. Täytä tiedot ja paina Julkaise painiketta.

### Tiedotteet

1. Paina sivupalkista Tiedotteet painiketta.
2. Poista tiedote painamalla roskakorikuvaketta.

### Lisää tiedote

1. Paina sivupalkista Lisää tiedote painiketta.
2. Täytä tiedot ja paina Julkaise painiketta.

### Yhteystietojen muokkaus

1. Paina sivupalkista Yhteystiedot painiketta.
2. Muokkaa haluamiasi tietoja ja paina Julkaise painiketta.

### Tilausten seuranta

1. Paina sivupalkista Tilaukset painiketta.
2. Valitse vetovalikosta haluamasi tila nähdäksesi kyseiseen tilaan kuuluvat tilaukset.
3. Päivitä tilauksen tila valitsemalla uusi tila Päivitä status-vetovalikosta.
