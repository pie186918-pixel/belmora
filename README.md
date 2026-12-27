# Fabbrica Belmora

Gioco horror 3D in prima persona per PC e telefono. Tre notti di prova in una fabbrica di bambole: monta i pezzi, trova quelle difettose e stai attento a quelle che si ribellano.

Si gioca nel browser, si installa come app e funziona anche offline.

## Metterlo online con GitHub Pages

1. Crea un repository **pubblico** su GitHub, per esempio `fabbrica-belmora`.
2. **Add file → Upload files**: trascina tutto il *contenuto* di questa cartella, comprese `icons`, `lib` e `fonts`. `index.html` deve stare nella pagina principale del repository. Poi **Commit changes**.
3. **Settings → Pages**: in *Source* scegli **Deploy from a branch**, poi `main` e `/ (root)`. **Save**.
4. Dopo uno o due minuti il gioco è su `https://TUO-NOME.github.io/fabbrica-belmora/`.

## Installarlo come app

- **Android (Chrome):** apri il link e tocca **Installa l'app** nel titolo, oppure menu ⋮ → *Installa app*.
- **PC (Chrome o Edge):** pulsante **Installa l'app** nel titolo, oppure l'icona nella barra degli indirizzi.
- **iPhone e iPad:** apri in Safari, *Condividi* → *Aggiungi alla schermata Home*.

L'installazione funziona solo dal link online, non aprendo `index.html` con un doppio clic.

## Comandi

| Azione | PC | Telefono |
|---|---|---|
| Muoversi | WASD | levetta a sinistra |
| Guardare | mouse | trascina a destra |
| Correre | Maiusc | Corri |
| Usare | E | Usa |
| Torcia | F | Torcia |
| Colpire | clic o Q | Colpo |
| Pausa | P | II |

## Aggiornare il gioco

Carica i file nuovi e cambia `VERSIONE` in `sw.js` (`belmora-1` → `belmora-2`), così chi l'ha installato riceve la versione nuova.

## Componenti di terzi

three.js r128 (MIT), font Limelight e Alegreya Sans (SIL Open Font License). Le licenze sono in `lib` e `fonts`.
