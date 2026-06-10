# Testiplaan: AinultOstunimekiri

## 1. Rakenduse kirjeldus

**Rakenduse nimi:** AinultOstunimekiri

**Eesmärk:**
Rakendus on mõeldud igapäevase ostunimekirja haldamiseks. Kasutaja saab kiiresti lisada vajalikud tooted, märkida need ostetuks ning eemaldada mittevajalikud kirjed.

**Olulisemad funktsioonid:**
- uute toodete lisamine;
- toodete märkimine ostetuks;
- toodete kustutamine;
- nimekirja filtreerimine oleku järgi;
- andmete säilitamine brauseris.

## 2. Testimise eesmärk

Testimisega kontrollitakse, kas rakendus töötab kasutaja jaoks arusaadavalt ja ilma veadeta. Eriti oluline on kontrollida lisamist, staatuse muutmist ja kustutamist, sest need on peamised tegevused, millega kasutaja rakendust igapäevaselt kasutab. Samuti tuleb kontrollida piirjuhtumeid ja veaolukordi, et rakendus ei laseks salvestada tühje kirjeid ega läheks katki ebatavalise sisendi korral.

## 3. Testjuhtumid

| Nr | Testi nimetus | Testimise sammud | Oodatav tulemus | Tegelik tulemus | Märkused |
| --- | --- | --- | --- | --- | --- |
| 1 | Uue toote lisamine | 1. Ava rakendus. 2. Kirjuta sisestusväljale `Õunad`. 3. Vajuta nupule `Lisa`. | Toode lisatakse nimekirja ja kuvatakse ootel olekus. |  |  |
| 2 | Toote lisamine Enteriga | 1. Ava rakendus. 2. Kirjuta sisestusväljale `Piim`. 3. Vajuta Enter-klahvi. | Toode lisatakse nimekirja ilma hiirt kasutamata. |  |  |
| 3 | Toote märkimine ostetuks | 1. Ava rakendus. 2. Leia nimekirjast olemasolev toode. 3. Klõpsa toote nimel. | Toode märgitakse ostetuks ja välimus muutub läbi kriipsutatud kujuks. |  |  |
| 4 | Toote kustutamine | 1. Ava rakendus. 2. Leia nimekirjast toode. 3. Vajuta nupule `Kustuta`. | Toode eemaldatakse nimekirjast. |  |  |
| 5 | Filtri kasutamine | 1. Ava rakendus. 2. Vali filter `Ostetud`. 3. Vali filter `Ootel`. | Iga filter kuvab ainult vastava olekuga tooted. |  |  |
| 6 | Veaolukord: tühi sisend | 1. Ava rakendus. 2. Jäta sisestusväli tühjaks. 3. Vajuta `Lisa`. | Tühi kirje ei lisandu nimekirja. |  |  |
| 7 | Piirijuhtum: tühikud sisendis | 1. Ava rakendus. 2. Sisesta ainult tühikud. 3. Vajuta `Lisa`. | Tühikuid sisaldavat tühja kirjet ei lisata. |  |  |
| 8 | Andmete säilimine lehe värskendusel | 1. Lisa üks toode. 2. Värskenda brauseri lehte. | Lisatud toode jääb alles, sest andmed salvestatakse localStorage'sse. |  |  |

## 4. Tulemuste hindamine

Test loetakse õnnestunuks, kui tegelik tulemus vastab oodatavale tulemusele. Kui tegelik tulemus erineb, märgitakse see veergu **Tegelik tulemus** ja lisatakse selgitus veergu **Märkused**.
