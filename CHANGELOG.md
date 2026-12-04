# Changelog

All notable changes to `@smable/ui`.

## Nevydáno

### 🔀 Spojeno z `release/0.22` (0.22.1)

Verze 0.22.1 vyšla 29. 11. 2026 z větve `release/0.22` pro Webovou pokladnu, takže 0.23.0–0.32.2 její
změny nemají: `PosItemTile` `count`, `PosCartRow` `last`, `PosPayMethodButton` a `PosTabBar` `count`
(popis u 0.22.1 níže). Další verze z `main` je obsahuje.

## 0.32.2 — 2026-11-27

- **`SmableAiWidget` nad patičkou hostitele** — lišta a karta čtou `--smable-ai-bar-lift` (výchozí 0) a zvednou se o něj; vkládací skript ho nastaví, když stránka drží u spodního okraje okna vlastní pruh (řádek součtů v reportech backoffice).

## 0.32.1 — 2026-11-19

- **`DateRangePicker` česky** — kalendář vlastního rozsahu má české názvy měsíců a dnů (`i18n="cs"`) a týden začíná pondělím (`startWeekOn="mon"`); dřív anglicky od neděle (BugHerd app #53).

## 0.32.0 — 2026-11-15

### 🧹 Dorovnání po fázi 4 auditu UI app.smable.cz

- **Esc v rozbalovacích menu** — `SmableActionsMenu`, `ExportMenu`, `DataTableExport`,
  `DataTableColumnsMenu`, `DataTableDensityMenu` a `DataTableBulkSelect` zavírají menu přes `useOverlay`
  (zásobník vrstev, bez zámku posunu): Esc v menu uvnitř draweru nebo dialogu zavře jen menu, ne i drawer
  (dřív `SmableActionsMenu` zavřel obojí najednou a ostatní menu na Esc nereagovala vůbec). Fokus se vrací na
  spouštěč; položka, která otevře `ConfirmDialog`, nechá fokus v dialogu.
- **`DataTableColumnsMenu` ovladatelné klávesnicí** — položky jsou `<button role="menuitemcheckbox"
  aria-checked>` v `role="menu"` (dřív `<label>` bez prvku formuláře, na který se nedalo dostat Tabem);
  spouštěč má `aria-haspopup="menu"`. `ExportMenu` a `DataTableExport` dostaly role `menu` / `menuitem`.
- **`DefaultShellLink` přes `forwardRef`** — `AppRail` ho vkládá do Radix `TooltipTrigger asChild`, který
  potřebuje ref; bez něj React hlásil „Function components cannot be given refs“. Vlastní `linkComponent`
  konzumenta má ref předat taky (JSDoc u `ShellLink`).
- **`SmableDatePicker` `prefix`** (jen `variant="default"`) — krátký popisek uvnitř pole před hodnotou pro
  filtry „Od“ / „Do“. Je součástí textu tlačítka, takže čtečka přečte „Od 1. 11. 2026“; `aria-label` vedle
  něj nepředávat.
- **`SmableDatePicker` kalendář u pravé hrany** — když by kalendář vyjel z okna (pole vpravo na telefonu),
  zarovná se k pravé hraně pole.
- **`SmableDatePicker` místo pro křížek** — s vyplněnou hodnotou má pole vpravo odsazení i na křížek
  (`pr-16`), text pod ikony nezajede. Pole s `prefix` (filtr) ukáže u vyplněné hodnoty místo kalendáře jen
  křížek, aby se datum vešlo do úzkého filtru; prázdné pole i pole bez `prefix` mají dál ikonu kalendáře.

## 0.31.0 — 2026-11-14

### ✨ DataTable pro hlavní tabulky app (fáze 4 auditu UI app.smable.cz)

Zpětně kompatibilní: všechny nové props jsou volitelné a bez nich se DataTable vykreslí stejně jako
v 0.30.0 — kromě karty a zaoblení níže (ověřeno porovnáním SSR na 57 dnešních voláních: HTML bez tříd
je shodné, liší se jen třídy `rounded-*` a `shadow-sm` karty).

- **`meta.align`** (`'left' | 'center' | 'right'`) na `ColumnDef` — zarovná hlavičku (`justify-end` /
  `justify-center` ve flexu s názvem a šipkou řazení, `text-right` / `text-center` na `<th>`), buňky
  těla, patičky, řádku filtrů i skeletonový pruh. Částky a čísla tak mají nadpis vpravo nad hodnotou.
- **`meta.fill`** — sloupec nedostane šířku a vyplní zbytek tabulky (ve `fixedLayout` typicky název).
- Typ **`DataTableColumnMeta<T>`** = `DataTableColumnExportMeta<T>` + `align` + `fill` (původní typ
  zůstává). Konzument s augmentací `ColumnMeta` (app `src/types/tanstack-table.d.ts`) ji přepne na
  `extends DataTableColumnMeta<TData>`. Typy `DataTableAlign`, `DataTableMobileBreakpoint`.
- **`pagination`** (`{ labels?, limitOptions?, showPageNumbers? }`, typ `DataTablePaginationOptions`; `limitOptions` výchozí 10, 20, 50, 100 jako vestavěné) —
  místo vestavěného stránkování se v kartě vykreslí knihovní `Pagination`: stránka a velikost ze stavu
  tabulky, změny přes `onPaginationChange` (nebo vnitřní stav + `persistKey`), celkem `totalCount`
  u `manualPagination`, jinak počet řádků po filtru. Je vidět, kdykoli je aspoň jeden záznam (i na
  jediné stránce — kvůli výběru počtu). Serverové stránkování bez `totalCount` celkový počet nezná,
  zůstane vestavěné. Výpočet je čistá funkce s testy (`data-table-layout.ts`).
- **`mobileRow`** (`(row) => ReactNode`) + **`mobileBreakpoint`** (`'sm' | 'md'`, výchozí `md`) — pod
  breakpointem místo tabulky seznam `<ul>`: řádky s dělicí čarou, klik / Enter / Mezerník volají
  `onRowClick` (kliky na tlačítka a pole uvnitř se ignorují), focus ring, `rowClassName` a zvýraznění
  výběru jako u tabulky. Stránkování, prázdný stav i `loading` (skeleton, `aria-busy`) platí pro oba
  pohledy. Na mobilu není patička ani zaškrtávátka výběru.
- **`filterToggle`** (výchozí `true`) — s `false` se nekreslí vestavěné „Více filtrů“ ani křížek
  „Zrušit filtry“; řádek filtrů řídí `filterable` + `showColumnFilters` (stránka má vlastní přepínač).
  Prázdná lišta se nevykreslí vůbec.
- **`toolbar`** smí být funkce `(table) => ReactNode` — kreslí se při každé změně stavu tabulky, takže do
  ní patří `DataTableColumnsMenu` / `DataTableDensityMenu` k tabulce z DataTable. Přes `tableRef` mimo
  DataTable se po přepnutí sloupce nepřekreslily fajfky (řízený stav o krok pozadu, neřízený vůbec)
  a druhý klik přepnul špatným směrem — ověřeno v jsdom. `tableRef` je teď layout effect (instance je
  u rodiče ještě před prvním vykreslením, `DataTableExport` v hlavičce neproblikne) a JSDoc popisuje,
  na co stačí (export, hromadné akce — čtou instanci až při interakci).
- **`emptyAction`** — akce pod prázdným stavem bez filtru (např. „Přidat položku“).
- **`labels.moreFilters`** (výchozí „Více filtrů“, dřív natvrdo i v `aria-label`) a **`labels.columns`**
  (`{ label?, title? }` pro menu sloupců u `columnToggle`).
- Oprava: řízený `columnOrder` se použije i bez `draggableColumns` a `persistKey` (dřív se tiše ignoroval; žádný konzument ho dnes takto nepředává).
- `DataTableColumnsMenu` přepíná sloupec podle aktuálního stavu tabulky (`toggleVisibility()`), ne podle
  stavu z posledního vykreslení menu.
- Karta (`appearance="card"`) má na úzkém displeji menší odsazení buněk (`px-2`, kraje `pl-3`/`pr-3`,
  od `md` beze změny `px-4`, `pl-6`/`pr-6`) — na telefonu se do tabulky vejde víc obsahu. Viditelné ve všech portálech.
- Výběr řádků: klik kamkoli do buňky se zaškrtávátkem přepne výběr a řádek neotevře (dřív jen zaškrtávátko 20 px,
  klik vedle otevřel řádek přes `onRowClick`).
- Známé: vestavěné stránkování DataTable má dál natvrdo češtinu („Zobrazeno … z“, „Stránka … z“,
  „N položek“) — dvojjazyčné stránky ať použijí `pagination`. Natvrdo česky jsou i texty
  `DataTableExport` („Export“, „N záznamů“, názvy formátů) a placeholder výchozího filtru „Filtr...“.

### 🎨 Zaoblení a karty (rozhodnutí 3 a 7)

Mění výchozí vzhled — týká se všech konzumentů (app, crm, helpdesk, fakturace-cockpit, partner …).

- **Karta `DataTable`** (`appearance="card"`): `rounded-2xl` + `shadow-sm` → `rounded-xl` bez stínu, okraj
  zůstává (jako `Card`). **`QuickActions`** a **`AlertBanner`**: `rounded-lg` → `rounded-xl`.
- **Ovládací prvky `rounded-xl` → `rounded-lg`** (jako `SmableButton` a výchozí `Input`): CTA „Přidat“
  a mobilní tlačítko „Další akce“ v `ListPageHeader`, CTA v `EmptyState`, pole `SearchBar`, spouštěč
  `SmableActionsMenu` `trigger="toolbar"`, spouštěče `DataTableColumnsMenu`, `DataTableDensityMenu`,
  `DataTableExport` a `ExportMenu`, v DataTable „Více filtrů“, křížek a tlačítko „Zrušit filtry“
  v prázdném stavu a tlačítka vestavěného stránkování, v `Pagination` šipky a čísla stránek.
- Šipka menu výběru `DataTableBulkSelect` `rounded` → `rounded-lg`, výchozí filtr sloupce (`Filtr...`)
  `rounded-md` → `rounded-lg`.
- Beze změny zůstávají panely menu, dialogy a rozbalený panel akcí `ListPageHeader` (`rounded-xl`).

### ✨ Výběr souboru, spinner, datum ve výchozím vzhledu (fáze 4 auditu UI app.smable.cz)

Nové props jsou volitelné. Dnešní volání `SmableDatePicker` (floating, i otevřený výběr) a `Badge`
ve vzhledu `soft` se vykreslí stejně jako v 0.30.0 (ověřeno porovnáním SSR a otevřeného stavu v jsdom).
Viditelně se mění jen `HeroCard`, `Badge variant="solid"` a znak minus v `Delta` — viz níže.

**Nové komponenty**
- **`FileInput`** — výběr jednoho souboru. `variant` `dropzone` (výchozí: čárkovaná plocha `rounded-xl`
  s ikonou, nadpisem a nápovědou; soubor jde i přetáhnout, plocha se při tom zvýrazní brand barvou) /
  `button` (vzhled `SmableButton variant="secondary"`, nápověda pod ním). Props `onFile(file)`, `accept`,
  `label`, `hint`, `icon` (komponenta, výchozí `Upload`), `disabled`, `loading` (spinner + „Nahrávání…“,
  výběr ani přetažení nejde), `error` (`string | boolean`), `fileName` (název vybraného souboru — pro
  formuláře, které soubor odešlou až později), `onReject(file)`, `labels` (`pick`, `drop`, `loading`,
  `rejected`), `id`, `name`, `className`. `ref` dává `open()`. Soubor, který neodpovídá `accept`
  (přetažený i vybraný přes „Všechny soubory“), nejde do `onFile` a pod polem se ukáže `labels.rejected`.
  Hodnota `<input>` se po každém výběru vynuluje, takže jde vybrat stejný soubor znovu — ruční
  `e.target.value = ''` v app odpadá. Čistá funkce `matchesAccept` (přípony bez ohledu na velikost
  písmen, MIME, `image/*`) je exportovaná, s testy.
- **`Spinner`** — malý ukazatel načítání (lucide `Loader2` + `animate-spin`, stejný vzhled jako
  dnešní ruční `<Loader2>` v app). `size` `xs` 12 / `sm` 14 / `md` 16 (výchozí) / `lg` 24 px, `tone`
  `current` (výchozí, barva okolního textu) / `neutral` (neutral-400) / `brand`, `label` (s ním
  `role="status"` + skrytý text, bez něj `aria-hidden`), `className`. **Nový kód má místo ručního
  `<Loader2 className="animate-spin">` používat `Spinner`**; celostránkové načítání dál `LoadingOverlay`,
  tlačítko dál `SmableButton loading` (obě beze změny).

**Rozšíření**
- **`SmableDatePicker`**: `variant="default"` — popisek nad polem, `h-10` (`size="small"` `h-9`),
  `rounded-lg`, okraj a focus ring jako `Input variant="default"`; k tomu `hint`, `error: string | boolean`
  a `aria-label` (pole bez viditelného popisku, např. filtr). Bez `variant` zůstává floating — i uvnitř
  `FieldVariantProvider variant="default"`; z kontextu se varianta nebere, aby se dnešní pickery mimo
  drawer nezměnily. Nově `labels` (`clear`, `time`, `done`; výchozí „Vymazat“, „Čas“, „Hotovo“) a výběr
  zavře i Escape (fokus se vrátí na pole; drawer nebo dialog kolem zůstane otevřený) — v obou variantách.
- **`HeroCard`** `size="sm"`: dlouhá hodnota se zkrátí výpustkou (`truncate`, celý text v `title`)
  místo přetečení přes dlaždici; karta má `min-w-0` (s `href` i odkaz). Popisek změny („vs. minulý
  týden“) se v úzké dlaždici zalomí celý pod šipku s číslem, ne napůl vedle ní.
- **`HeroCard`** `size="lg"` (výchozí): zaoblení `rounded-lg` → **`rounded-xl`** (rozhodnutí 7 — karty
  jako `Card`). Jinak beze změny.
- **`Badge variant="solid"`**: tmavší odstíny, aby bílý text měl kontrast aspoň 4,5:1 (WCAG AA). Blue,
  purple, pink a red 500 → 600; cyan, amber, orange, emerald a brand 500 → 700; neutral-500 zůstává.
  Týká se app (`FeatureGatePage`, `FeatureTeaser`, `StepImportMenu`). `soft` beze změny. Hlídá test
  `badge-contrast.test.mjs`.
- **`Delta` / `formatDelta`**: záporná čísla s typografickým minus U+2212 (`−4,5 %`) místo spojovníku,
  v každém locale. Zastaralý tvar `HeroCard change={{ value, isPositive }}` u `lg` píše dál „-12%“
  (beze změny).

## 0.30.1 — 2026-11-14

### 🐛 DateRangePicker: vlastní období od půlnoci

- Začátek vlastního období je 00:00 prvního dne. Dřív nesl čas, kdy se kalendář otevřel, takže účty
  z prvního dne před tímto časem chyběly.
- Výběr jednoho dne vrací celý den. Kalendář posílá stejný `Date` jako začátek i konec a nastavení
  konce na 23:59:59 posunulo i začátek, takže okno mělo nulovou délku.

## 0.30.0 — 2026-11-14

### ✨ Zobrazení dat (fáze 3 auditu UI app.smable.cz)

Zpětně kompatibilní: nové props jsou volitelné a dnešní volání `HeroCard`, `Badge` a `LoadingOverlay`
se vykreslí stejně jako v 0.29.1 (ověřeno porovnáním SSR výstupu). Jediná změna výstupu jsou atributy
`role="status"` a `aria-live="polite"` u `LoadingOverlay`.

**Nové komponenty**
- **`Card`** — rámeček obsahu: `rounded-xl`, okraj neutral-200/800, bílé/neutral-900 pozadí, bez stínu.
  `title`, `description`, `icon` (čtverec 9×9 jako karty nastavení), `actions` (vpravo v záhlaví),
  `header` `inline` / `bar` (šedý pruh s nadpisem velkými písmeny jako detail objednávky),
  `padding` `none` / `md` / `lg` (0 / p-4 / p-6, výchozí md; u `bar` platí pro obsah pod pruhem),
  `tone` `default` / `muted`, `onClick` (celá karta je `<button>` s focus ringem), `href` +
  `linkComponent` (typ `ShellLink`, výchozí `<a>`), `selected` (okraj brand-500 + pozadí brand-50,
  u tlačítka `aria-pressed`), `disabled`, `className`. Klikací karta nesmí uvnitř mít další ovládací prvky.
- **`Delta`** — změna oproti minulému období: šipka a barva (růst emerald, pokles red, `invert` prohodí
  barvy, šipka ukazuje skutečný směr). `value: number | null` (null nevykreslí nic, nula je šedá bez
  šipky), `unit` `%` / `pp`, `suffix`, `size` `xs` / `sm`, `unitLabel` (výchozí „%“ a „p. b.“), `locale`
  (výchozí `cs-CZ`), `fractionDigits` (výchozí 1). Čistá funkce `formatDelta` je exportovaná, s testy.
- **`Skeleton`** — `className`, `width`, `height`, `rounded` `md` / `lg` / `xl` / `full`;
  `bg-neutral-200 dark:bg-neutral-800 animate-pulse`, `aria-hidden`. Základ shodný s crm/helpdesk/partner.
- **`KeyValueList` + `KeyValueRow`** — „popisek → hodnota“ jako `<dl>` s tmavým režimem. List:
  `divided`, `tone` `plain` / `muted` (šedý box), `size` `sm` / `md`, `columns` 1–3 (mřížka pro
  skládané řádky). Řádek: `emphasis` `default` / `strong` / `positive` / `negative` / `muted`,
  `layout` `inline` / `stacked`, `icon`, `href`, `mono`. `PosKeyValueRow` zůstává beze změny.

**Rozšíření**
- **`HeroCard`**: `icon` je volitelná; `size` `lg` (výchozí, dnešní vzhled) / `sm` (KPI dlaždice: p-4,
  hodnota text-2xl, ikona v tónovaném čtverci 40 px vpravo, rounded-xl); `iconTone` (`BadgeTone`);
  `tone` `default` / `brand` / `positive` / `negative`; `valueTone` `default` / `positive` /
  `negative` / `warning`; `subtitle: ReactNode`. `change` přijímá `{ value: number | null, label?,
  unit?, invert?, isPositive? }` a nový tvar kreslí přes `Delta`. Dosavadní `{ value, label, isPositive }`
  se u `lg` vykreslí přesně jako dřív (bez šipky, „+12%“, zelená/červená podle `isPositive`).
  `highlight` je zastaralý alias pro **`tone="negative"`** (dnešní červená karta), ne pro `brand`:
  používají ho poplachové karty (nízký sklad, po splatnosti, nepřiřazené leady), které musí zůstat červené.
- **`Badge`**: text se nezalamuje (`whitespace-nowrap`) — v úzkém sloupci tabulky se dřív „Připravuje se“ rozpadlo na dva řádky.
- **`Badge`**: `variant` `soft` (výchozí) / `solid` (plná barva tónu, bílý text), `dot` `true` / `'pulse'`
  (tečka v barvě tónu, pulse = živý stav, respektuje `prefers-reduced-motion`), HTML atributy `<span>`
  (`title`, `className`, `data-*`, `aria-*`).
- **`LoadingOverlay`**: `fill` `viewport` (výchozí, `min-h-[80vh]`) / `container` (`py-12`, vyplní
  rodiče), `role="status"` + `aria-live="polite"`. Exportovaný typ `LoadingOverlayProps`.

### ✨ Tabulky a hlavičky detailů (fáze 3 auditu UI app.smable.cz) + mezery z fáze 2

Zpětně kompatibilní: všechny nové props jsou volitelné a bez nich se komponenty vykreslí i chovají
stejně jako v 0.29.1 (ověřeno porovnáním SSR i otevřených stavů v jsdom).

- **`DataTable`**: `appearance` `card` (výchozí, dosavadní karta) / `plain` (bez karty a stínu,
  odsazení `px-3 py-2`, pro malé tabulky v detailech, dialozích a drawerech; export, sloupce, hustota,
  výběr, patička, lepivá hlavička i `maxBodyHeight` fungují v obou). `sortable={false}` vypne řazení
  celé tabulky (i uložené). `loading` vykreslí skeletonové řádky (`animate-pulse`, podle počtu
  sloupců) a `aria-busy` na tabulce, prázdný stav se během načítání neukáže; počet řádků `loadingRows`,
  jinak kolik je jich na stránce, jinak 5. Typ `DataTableAppearance`.
- **`ListPageHeader`**: `back` (`{ label, onClick?, href? }`, odkaz „Zpět“ s šipkou nad hlavičkou
  jako v detailech app; s `href` odkaz, jinak tlačítko), `linkComponent` (router link pro `back.href`,
  typ `ShellLink`), `titleAddon` (např. odznak vedle titulku). Exportované typy `ListPageHeaderProps`,
  `ListPageHeaderBack`.
- **`Combobox`**: řízený text `inputValue` + `onInputChange(text, reason)` (`input` / `select` /
  `clear` / `reset`, nezávislý na `value`), `freeSolo` (blur ani Esc nevrací rozepsaný text),
  `openOnFocus` (výchozí `true`), `openOnEnter` (Enter otevře zavřený seznam), `clearable` (výchozí
  `true`; s `false` je vpravo `suffix` i u vybrané hodnoty), `onKeyDown` (před vlastní obsluhou,
  `preventDefault()` ji přeskočí). Pokryje lokální `ElementCombobox` příjemky v app — mapování je
  v komentáři u komponenty. Typ `ComboboxInputChangeReason`.
- **`SmableActionsMenu`**: `maxHeight` (číslo = px nebo CSS délka), delší menu se posouvá.
  Nahrazuje hack `[&_[role=menu]]:max-h-64`.
- **`SelectionAction`**: `disabled`, `iconOnlyOnMobile` (pod `sm` jen ikona, text jako aria-label).
  Exportovaný typ `SelectionActionProps`.
- **`TextButton`**: `tone="inherit"` — barva z okolního textu (`text-current`), pro odkazy v barevných
  bannerech.

## 0.29.1 — 2026-11-14

### 🐛 Pagination: šipka výběru počtu na stránku

- `<select>` „20 položek“ má `pr-8`. Šipka, kterou kreslí `@tailwindcss/forms`, se jinak překrývala s textem.

## 0.29.0 — 2026-11-14

### ✨ Tlačítka a formuláře (fáze 2 auditu UI app.smable.cz)

Zpětně kompatibilní, výchozí vzhled se nemění: všechny nové props jsou volitelné a bez nich se
komponenty vykreslí stejně jako v 0.28.1. Výjimky vypsané na konci jsou opravy, o které audit žádal.

**Nové komponenty**
- **`TextButton`** — tlačítko vzhledu odkazu („Zpět“, „Vymazat vše“): `tone` `brand` / `neutral` /
  `danger` (výchozí brand), `size` `xs` / `sm` / `inherit` (výchozí inherit), `icon`, `iconRight`,
  `underline` `hover` / `always` / `none` (výchozí hover), `forwardRef`, `type="button"`. Zakázané
  tlačítko nemění barvu ani nepodtrhává při najetí.
- **`Chip`** — interaktivní pill pro filtry a volby: `selected` (`aria-pressed`, barva podle `tone`,
  sdílený typ `BadgeTone`, výchozí brand), `count` („(n)“, při 0 a nevybraném stavu zakázaný),
  `icon`, `size` `sm` / `md` (h-7 / h-8). S `onRemove` vykreslí × jako sourozenecké tlačítko
  (`removeLabel`, výchozí „Odebrat“). `Badge` zůstává neinteraktivní.
- **`Switch`** — samotný přepínač `role="switch"`: `checked`, `onChange(checked)`, `disabled`,
  `size` `sm` / `md`, `tone` `green` / `brand` (výchozí zelená jako `Toggle`), `aria-label` /
  `aria-labelledby`, `forwardRef`. `Toggle` ho používá uvnitř.
- **`Combobox`** — přesun z app (`components/ui/Combobox.tsx`). Props app zůstávají (`label`, `value`,
  `onChange`, `options`, `loadOptions`, `debounceMs`, `limit`, `placeholder`, `required`, `error`,
  `disabled`, `autoFocus`, `highlight`, `emptyText`), app jen mění import. Texty přes
  `labels` s českými výchozími (`clear`, `loading`, `noResults`, `create(q)`, `minChars(n)`).
  Nově `minChars`, `filter` (výchozí `smartFilter`), `renderOption(o, { active, selected, query })`,
  `onCreate(query)` (položka „Vytvořit …“, když se žádná volba nejmenuje stejně), `clearOnSelect`,
  `getOptionDisabled` (šipky zakázané přeskakují), `prefix`, `suffix`, `inputRef`, `hint`,
  `error: string | boolean`, `aria-label`, `variant`, `size`. Vzhled podle `FieldVariantContext`
  jako `Input` (v `SmableDrawer` floating), floating label má kontrast podle WCAG jako `Input`.
  Esc zavře jen seznam, ne drawer kolem. Čistá logika je v modulu s testy.
- **`FormSection`** — přesun z app (`FormParts.tsx`), API beze změny (`title`, `action`, `children`,
  `className`). Nově `description`, `collapsible` + `open` / `defaultOpen` / `onOpenChange`; sbalený
  obsah zůstává v DOM (`hidden`), rozepsaná pole o hodnotu nepřijdou.
- **`pageWindow(page, totalPages)`** — čistá funkce pro čísla stránek (exportovaná, s testy).

**Rozšíření**
- **`SmableActionsMenu`**: `trigger` `default` / `icon` (jen ikona, `label` je aria-label) /
  `toolbar` (vzhled `DataTableColumnsMenu`: h-9, rounded-xl, okraj) / vlastní element (dostane
  `onClick`, `aria-haspopup`, `aria-expanded`, vlastní `onClick` se zachová), `icon`, `active`
  (zvýrazněný toolbar = aktivní filtr), `placement` `bottom` / `top`. Položka: `selected`
  (fajfka vpravo, `role="menuitemradio"` + `aria-checked`) a `meta` (např. počet vpravo).
- **`StatusTabs`**: `count` je volitelný (bez něj žádný odznak, v `<select>` na mobilu bez „(n)“),
  `size` `sm` / `md` (sm = segmentový přepínač), `fullWidth`, `icon` u záložky. Exportované typy
  `StatusTab`, `StatusTabsProps`.
- **`ViewToggle`**: `options` (`{ value, icon, label }[]`, generická hodnota) pro vlastní volby,
  výchozí zůstává Karty / Tabulka a `labels` funguje dál.
- **`Pagination`**: `showPageNumbers` — tlačítka stránek mezi šipkami (první, poslední, okno 5 stránek
  u kraje nebo aktuální ± 1, mezery „…“, vždy 7 míst, aby šipky neposkakovaly). Aktivní stránka
  neutral-900 jako `SmableButton primary`. Na mobilu zůstává text „3 / 12“. Nový volitelný label
  `page(n)` (aria-label, výchozí „Stránka n“).
- **`SelectionAction`**: `icon` je volitelná.
- **`Input` / `Select` / `Textarea`**: `size="small"` pro výchozí variantu (h-9 px-2, u Textarea
  px-2 py-1.5) do buněk tabulek; bez `variant` vykreslí výchozí variantu i v `SmableDrawer`
  (floating malou velikost nemá). `hint` pod polem (`aria-describedby`, schová se, když je vidět
  text chyby), `error: string | boolean` (`true` = jen červený okraj, `aria-invalid` bez popisu).
- **`Checkbox`**: `label`, `description` (`aria-describedby`), `bordered` (karta, vybraná s okrajem
  brand), `onCheckedChange(checked)` vedle dosavadního `onChange(e)`. Klik na popisek přepne
  přes `<label>`. Bez `label` se vykreslí stejně jako dřív; s `label` patří `className` na celý řádek.
- **`Toggle`**: `disabled`, `tone`. Uvnitř `Switch`; řádek ignoruje kliky z přepínače místo
  `stopPropagation`, každé místo (přepínač, kulička, popisek) přepne právě jednou.
- **`SearchBar`**: `forwardRef` na input, `shortcut` (nápověda „⌘K“ u prázdného pole, zkratku obsluhuje
  konzument), `onEnter(value)`, `size` `sm` / `md` (sm = h-9), `className` (bez něj dál
  `flex-1 max-w-md`), `autoFocus`, `aria-label` (výchozí dál `placeholder`).
- **`ToastProvider`**: `position` `top-right` (výchozí) / `top-center` / `bottom-right` /
  `bottom-center`; spodní pozice počítají s `--smable-ai-bar-reserve`.
- **`SectionTitle`**: `controlsId` u `collapsible` přidá `aria-controls` a `aria-expanded`.

**Viditelné změny bez nových props**
- Výchozí `Select` a `Textarea` s `error` mají červený okraj jako `Input` (dřív jen text pod polem).
- Floating `Select` a `Textarea`: label s kontrastem podle WCAG AA jako floating `Input`
  (neutral-600 / tmavý neutral-400, chyba red-600 / tmavá red-400).
- `Toggle`: přepínač se vedle dlouhého popisu už nesmrskne (`flex-shrink-0`; dřív při zalomeném popisu
  klesl až na 22 px a kulička vyjela ven).

Typy: `error` u polí je `string | boolean`, `StatusTab.count` je volitelný, `ViewToggle` je generický
(výchozí `'grid' | 'list'`), `SearchBar` je `forwardRef`. Kdo nad nimi staví vlastní typy, ověří je
typecheckem.

Chyba z boardu „Toggle nereaguje na klik přímo na přepínači“ je opravená od 0.14.0 (`e33f365`): přepínač
měl `onClick={e => e.stopPropagation()}` bez vlastního přepnutí. Týká se jen konzumentů pod 0.14.

## 0.28.1 — 2026-11-14

### 🐛 Overlaye: zámek posunu a Esc přes všechny vrstvy

- **Stránka už nezůstane bez posuvníku** po zavření `ConfirmDialog`/`SmableDialog` otevřeného nad
  `SmableDrawer`. Drawer, dialogy i `PosSheet` sdílí jeden počítaný zámek posunu (`scroll-lock`): první
  vrstva uloží původní `overflow`, poslední ho vrátí, pořadí zavírání nehraje roli. Dřív si drawer při
  každém překreslení rodiče (inline `onClose`) uložil `hidden` od dialogu a po zavření ho vrátil.
- **Esc zavře jen nejvrchnější vrstvu**: `SmableDrawer` a `PosSheet` jdou přes `useOverlay` jako dialogy,
  takže Esc v potvrzení nad drawerem zavře jen potvrzení. `SmableDrawer` navíc po zavření vrací fokus.
- **`SmableDrawer closeLabel`** (výchozí „Zavřít“): popisek křížku pro čtečky, např. v angličtině.

## 0.28.0 — 2026-11-13

### ✨ Overlaye a hlášky (fáze 1 auditu UI app.smable.cz)

- **`SmableDialog`** (nový): vycentrovaný modál přes portál do `body`, `z-[60]` nad `SmableDrawer`. Hlavička
  s nadpisem, `subtitle` a křížkem vpravo (`closeLabel` je povinný, bez výchozí češtiny), tělo se posouvá
  (panel max. 85vh), `footer` zůstává vidět a tlačítka zarovná vpravo. `size` `sm` / `md` / `lg`
  (max-w-md / xl / 2xl, výchozí `md`), `bodyFlush` pro výběrová okna se SearchBarem nahoře,
  `initialFocusRef`. `dismissible={false}` vypne Esc, klik na pozadí i křížek (běžící request).
  `role="dialog"`, `aria-modal`, `aria-labelledby` na nadpis, `aria-describedby` na podtitulek. Pole
  uvnitř mají výchozí variantu i v dialogu otevřeném z draweru.
- **Společné chování overlayů** (interní hook `useOverlay`): Esc zavře jen naposledy otevřený dialog
  (ConfirmDialog nad SmableDialogem už nezavře oba), zámek posunu vrátí předchozí `overflow`, po zavření
  se fokus vrátí na prvek, odkud se dialog otevřel. Esc, který už zpracoval prvek uvnitř
  (`defaultPrevented`) nebo který patří IME, dialog nezavře. `SmableDrawer` a `PosSheet` hook zatím
  nepoužívají — Esc nad dialogem otevřeným z draweru zavře i drawer, stejně jako dřív.
- **`ConfirmDialog`** stojí na stejném rámu. Nové volitelné props: `children` (pod popisem — pole
  „opiš název“, výběr důvodu), `confirmDisabled`, `size` (výchozí `sm` = dnešní šířka). Vzhled, `busy`,
  `error`, fokus na Zrušit a `role="alertdialog"` zůstávají; chyba má navíc `role="alert"`
  a po zavření se fokus vrací.
- **`ToastProvider` + `useToast`** (nové): stejný tvar jako lokální `Toast.tsx` v crm, helpdesku
  a partneru (`show(tone, message)`, `success`, `error`, `info`) — přechod je změna importu a `closeLabel`
  u provideru. Navíc: druhý argument `{ duration, action }`, chyby `role="alert"` a 8 s, ostatní
  `role="status"` a 4 s, `duration: null` (i 0) drží do zavření, pauza při najetí myší a fokusu,
  časovače se při odpojení ruší, vidět nejvýš `max` hlášek (výchozí 3). Nad limit se vytlačí nejstarší
  běžná hláška, chyby a hlášky bez časovače až nakonec. Fronta je čistý modul s testy.
- **`AlertBanner`**: typ `success`, ikona podle typu (✓ / ⚠ / ! / i — dřív všude trojúhelník),
  `message` bere `ReactNode`, nové `title`, `action` (`{ label, onClick }`, např. „Zkusit znovu“)
  a `className`. Bez `className` zůstává `mb-6`, předané třídy ho nahradí — konec hacku `[&>div]:mb-0`.
  Typ `error` má `role="alert"`.
- **`SmableDrawer description`**: popis pod velkým nadpisem (jen s `largeTitle`).
- **`SmableButton`**: velikost `xs` (h-8), varianta `danger-ghost` (červený text bez pozadí — koš
  v řádku), `iconOnly` (čtverec 32 / 36 / 40 / 44 px, vždy s `aria-label`; při `loading` jen spinner),
  `pressed` (`aria-pressed` + aktivní vzhled u secondary / ghost / danger-ghost). `SmableActionsMenu`
  zná velikost `xs`.

Zpětně kompatibilní: nové props jsou volitelné, výchozí hodnoty i barvy existujících variant se nemění
(`primary` zůstává černé). Viditelné změny bez nových props: ikony `AlertBanner` u typů error a info
a návrat fokusu po zavření `ConfirmDialog`. Typy `SmableButtonVariant`, `SmableButtonSize`
a `AlertBannerType` se rozšířily — kdo nad nimi má vyčerpávající `Record`, doplní klíče.

## 0.27.1 — 2026-11-13

### 🐛 Opravy z auditu UI app.smable.cz

- **`Input` floating vykreslí `suffix`** (jednotka vpravo v poli). Dřív se `suffix`, `prefix` a `labelAction`
  rozprostřely jako atributy na `<input>` a jednotka nebyla vidět. Floating variantu často určí kontext
  (`SmableDrawer`), takže se to týkalo i polí bez `variant`. Má-li pole `trailing`, vyhrává `trailing`.
- **`Select` bez druhé šipky:** `bg-none` v obou variantách. `@tailwindcss/forms` kreslí na každý `<select>`
  šipku jako `background-image`, vedle vlastní `ChevronDown` byly v poli dvě.
- **`SmableActionsMenu`:** panel má `role="menu"`, položky `role="menuitem"`, oddělovač `role="separator"`.
- **Texty přes props** (výchozí zůstávají česky, chování se nemění): `Pagination labels`,
  `BulkActionsBar clearLabel`, `SearchBar clearLabel`, `AlertBanner dismissLabel`, `ViewToggle labels`,
  `HeroCard hrefLabel`. Anglická verze aplikace tak nemusí ukazovat češtinu.

## 0.27.0 — 2026-10-26

### ⚡ Smable AI — popis dovednosti v seznamu po „/“

- **`SmableAiSlashCommand.description`** (volitelné): krátký popis pod názvem dovednosti, jeden řádek,
  delší se zkrátí. Bez popisu vypadá řádek jako dřív. Hledání po „/“ dál filtruje jen podle názvu.

## 0.26.0 — 2026-10-26

### ⚡ Smable AI — odolné vůči Shadow DOM

- **`SmableAiPortalProvider` (`container`) a `useSmableAiPortalContainer()`**: kam Smable AI vykresluje
  portály (lišta, nabídka „+“, seznam dovedností po „/“). Bez provideru zůstává `document.body`, takže
  stávající použití v light DOM se nemění. V Shadow DOMu předej prvek uvnitř shadow rootu.
- Fokus se čte přes `shadowRoot.activeElement` (ne `document.activeElement`, který v shadow rootu vrací
  hostitele), klik mimo a Esc se vyhodnocují přes `composedPath()` (listenery na `document` vidí `target`
  přesměrovaný na hostitele) a `getElementById` hledá v kořeni prvku. Díky tomu uvnitř shadow rootu
  nabídka „+“ nezavře klik na položku a Esc zavře správnou vrstvu.
- Interní pomůcky `deepActiveElement`, `isEventInside`, `isEventInPopover`, `rootOf` (s testy), ven se neexportují.

## 0.25.0 — 2026-10-25

### ⚡ Smable AI — dovednosti po „/“

- **`SmableAiComposer` prop `slash`** (`SmableAiSlash`: `commands`, `label`, `emptyLabel`): „/“ jako první
  znak zprávy otevře nad polem seznam dovedností (`SmableAiSlashCommand`: `id`, `label`, `text`). Psaní za
  „/“ seznam zužuje podle názvu, bez diakritiky a velikosti písmen; mezera nebo nový řádek ho zavře.
- Fokus zůstává v poli: šipky posouvají výběr (`aria-activedescendant`, pole má `aria-autocomplete="list"`),
  Enter nebo Tab vloží `text` dovednosti místo „/…“ s kurzorem na konci, klik také. Dokud je seznam otevřený,
  Enter neodešle; bez shody ukáže `emptyLabel`. Esc zavře jen seznam (lištu widgetu ne) a text nechá —
  znovu se otevře až po smazání „/“.
- `SmableAiChat` `composer` propouští i `slash`. Nové pomocné funkce `slashQuery` a `filterSlashCommands`
  (interní, s testy). Bez propu `slash` se pole chová beze změny.

## 0.24.0 — 2026-10-23

### ✨ Smable AI — chat a plovoucí widget (`smable-ai/`)

- **Nové komponenty** `SmableAiChat`, `SmableAiMessage` + `SmableAiMessageList`, `SmableAiComposer`,
  `SmableAiSuggestions`, `SmableAiEmptyState`, `SmableAiConversationList`, `SmableAiCapabilities`
  a `SmableAiWidget` — stavební díly asistenta Smable AI pro app (stránka „Zeptat se“) i pro
  plovoucí lištu a panel nad libovolnou stránkou.
- Komponenty jsou **jen prezentační**: texty přes `labels` (`SmableAiLabels`), obsah odpovědi přes
  `renderContent` (markdown zůstává v konzumentovi), data a akce přes props a callbacky — bez i18n,
  bez fetche, bez nových závislostí.
- `SmableAiMessage`: bublina uživatele vpravo, odpověď s řádkem zdrojů (`sources`), odkazy do nápovědy
  (`help`, jen `https://`), palce s `aria-pressed` (`onFeedback`), chybová bublina z `labels.errors[kind]`
  s „Zkusit znovu“ jen u poslední zprávy, jen pro `unavailable` / `generic` a ne během čekání na odpověď.
- `SmableAiMessageList`: roluje dolů při nové zprávě, při čekání i při přepnutí konverzace; živá oblast
  pro čtečky (`sr-only`, `aria-live="polite"`) hlásí `labels.pending` během čekání a `labels.answered`
  (u chybové bubliny její text), jakmile odpověď dorazí — obsah odpovědi se nepředčítá.
- `SmableAiComposer`: Enter odešle, Shift+Enter nový řádek, během skládání znaků (IME) neodesílá,
  prázdný text neodesílá; počítadlo znaků se ukáže, když zbývá ≤ 200 z 2 000. Písmo 13 px na řádku
  20 px (i na stránce `/ai/chat`), `resize-none`, výška `minRows` (výchozí 1 — jeden řádek svisle na
  středu tlačítka Odeslat, stránka tak zůstává jako dosud) až 6 řádků; posuvník se zapne až nad
  6 řádků (dřív se na Windows ukazovaly šipky posuvníku, když se placeholder zalomil); výška se
  přeměří i při změně šířky pole (`ResizeObserver`, např. karta → panel). `bare` vypne rámeček,
  pozadí, ring a počítadlo (chrome dodá obal). S `onRecordingChange` u prázdného pole mikrofon místo Odeslat (s textem Odeslat, při
  nahrávání stop zůstává vidět; bez `onRecordingChange` je Odeslat vždy): klik přepne `recording`,
  při nahrávání červený stop s pulzem (bez pulzu při `prefers-reduced-motion`) a červený
  placeholder `labels.listening`; tlačítko má stálý název `labels.dictate` s `aria-pressed`
  (při nahrávání `title` `labels.stopDictation`) — zatím jen nahrávání, do pole se nic nevkládá.
- `SmableAiComposer` `menu` (`SmableAiMenuItem[]`, rozhodnutí PO 24. 10.): tlačítko **„+“** před
  mikrofonem / Odeslat otevře nabídku nad polem (portál s pevnou pozicí — lišta, karta ani panel ji
  neořízne; `data-smable-ai-popover`, takže klik do ní widget nesbalí). Položka má `icon`, `meta`,
  `disabledHint` (neaktivní s poznámkou), `separatorBefore` a buď `onSelect`, nebo `submenu`
  (`SmableAiSubmenu`: `items`, volitelně `search` s hodnotou u hosta, `loading`, `emptyLabel`, `onOpen`).
  Klávesnice: šipky, Home/End, Enter, → / ← do a z podnabídky, Esc o úroveň zpět (před Esc widgetu),
  Tab zavře. Hlavní nabídka je `menu`, podnabídka s hledáním `combobox` + `listbox`. Po výběru jde
  fokus na konec pole. Nové `labels.menu` a `labels.back`; pomocníci `appendToken` (vloží token
  s mezerami do `maxLength`) a `clipText`.
- `SmableAiWidget` — **plovoucí lišta ve stylu Shopify Sidekick** (rozhodnutí PO 23. 10.; místo
  karty vpravo dole nad spouštěčem). API: `expanded` + `onExpandedChange`, `placement` (`'float'` |
  `'panel'`, výchozí `float`) + `onPlacementChange`, `collapseOnOutsideClick` (výchozí `false`);
  `open` a `onClose` zmizely.
  - Sbaleno: od `lg` lišta ~44 px dole uprostřed obsahu (centruje se podle CSS proměnné
    `--smable-ai-inset-left` na `:root`/`body`), píše se rovnou do ní a fokus ani psaní ji
    nerozbalí; pod `lg` kulatá ikona 52 px vpravo dole.
  - Centrování a šířky počítají se `100%`, ne se `100vw` ze zadání: u `fixed` je `100%` šířka okna
    bez posuvníku, `100vw` posuvník započítá a lišta by na Windows ujížděla o půl jeho šířky doprava.
    Levý okraj se počítá přímo (střed − polovina šířky), bez `translate` — lišta ani karta tak nejsou
    containing block pro `fixed` nabídky hosta.
  - Odeslání z lišty, avatar i Připnout otevřou od `lg` konverzaci v **panelu vpravo**
    (`onPlacementChange('panel')` + `onExpandedChange(true)`, rozhoduje `matchMedia` v okamžiku akce);
    pod `lg` celá obrazovka, bez `onPlacementChange` karta 560 × 640 px rostoucí nahoru (záložní stav,
    sbalí ji šipka, Esc nebo volitelně klik mimo). Připnout v hlavičce karty je jen od `lg` a pod `lg`
    panel nikdy nenastaví.
  - Panel `SMABLE_AI_PANEL_WIDTH` (420 px) je `fixed`, jen s 1px čárou vlevo, bez stínu a zaoblení;
    host od `lg` zúží obsah (`padding-right`). Zavře ho jen křížek (`onPlacementChange('float')` +
    `onExpandedChange(false)`), Esc v panelu jen zavře historii, klik mimo ho nezavře; panel je vždy
    rozbalený i při `expanded=false`.
  - Pole dotazu je ve všech stavech **stejný uzel `textarea`** (portál pořád v `body`, mění se jen
    třídy, stabilní pozice dětí) — text, kurzor, fokus i IME přežijí rozbalení, sbalení i připnutí.
  - Nemodální `role="region"` s názvem `labels.assistant`; Esc jen s fokusem uvnitř (Select ani
    SmableDrawer jinde na stránce ho neberou), zpracovaný Esc označí `preventDefault()`; po sbalení je
    fokus v poli lišty, pod `lg` na ikoně; klik mimo fokus neposouvá (ani když host sbalení odmítne,
    příznak nepřežije do dalšího sbalení). Historie jen s `conversations` + `groupLabels`, Celá stránka
    jen s `onExpand`.
  - Kontext `SmableAiWidgetContext` (`{ collapsed, expand }`): `SmableAiChat` ve sbalené liště
    vykreslí jen pole dotazu (bez rámečku, jeden řádek, bez hintu) a odeslání obalí voláním `expand()`.
    Mimo widget se chat chová jako dosud (jeden řádek). `composer` v `SmableAiChat` propouští i
    `leading`, `trailing`, `recording` a `onRecordingChange`.
- **`BulkActionsBar` nad lištou Smable AI**: `bottom: calc(1.5rem + var(--smable-ai-bar-reserve, 0px))`
  a střed na obsahu `calc(var(--smable-ai-inset-left, 0px) + (100% − inset-left − inset-right) / 2)`
  (s vlastním `-translate-x-1/2`). Bez proměnných vypadá přesně jako dřív (`bottom-6`, `left-1/2`).
  Proměnné nastavuje host na `:root`/`body`, viz README.
- **`SmableAiActionCard`** (Figma `115:1626`) — karta změny, kterou asistent připravil ke schválení:
  titulek s tužkou, řádky položka · před → po (bez `before` jen nová hodnota, prázdný `before` ukáže
  „→ po“; úzký widget řádek zalomí),
  volitelné oranžové `warning` a `note`, tlačítka Potvrdit (primární, ikona ✓) / Zrušit (ghost) jen ve
  stavu `pending` a jen s `onConfirm` / `onCancel`; `busy: 'confirm' | 'cancel'` točí jmenované tlačítko
  a obě vypne (spinner sedí i po znovupřipojení karty, např. zavřený a otevřený widget); po kliknutí karta
  další kliky ignoruje, dokud konzument nenastaví `busy` nebo se nezmění `status` (rychlý dvojklik). Ostatní
  stavy (`executed`, `cancelled`, `expired`, `stale`, `failed`) ukážou štítek `labels.statuses[status]`,
  `failed` navíc `error`. **`confirming` je oproti zadání bez tlačítek i bez spinneru** — akce, kterou
  server zamkl a nedokončil, by jinak točila navždy; ikonu stavu točí jen `busy`. Přechod z tlačítek na
  štítek hlásí živá oblast a fokus kliknutého tlačítka přejde na štítek; po nepovedeném pokusu (`busy`
  zhasne, akce dál `pending`) pozdější refetch na `expired` / `stale` fokus nebere. Typy `SmableAiActionStatus`,
  `SmableAiActionRow`, `SmableAiActionLabels` (samostatné, `SmableAiLabels` se nemění). Kořen karty je
  `relative`, takže skrytá šipka (`sr-only`) neuteče ze seznamu zpráv a nenatahuje stránku.
- **`SmableAiMemoryNotice`** — řádek pod odpovědí, když si Smable AI něco uložila do paměti (nebo to
  upravila či zapomněla): ikona mozku, `text` (13 px, nejvýš dva řádky) a vpravo malé ghost tlačítko
  `labels.undo`. Stav drží konzument: `undoing` točí tlačítko a vypne ho, `undone` ho nahradí šedým
  `labels.undone`, `failed` ukáže červené `labels.failed` a tlačítko je znovu aktivní. `role="status"`.
  Typy `SmableAiMemoryNoticeProps`, `SmableAiMemoryNoticeState`. Patří do `renderMessageExtra`.
- `SmableAiChat` / `SmableAiMessageList` / `SmableAiMessage`: volitelný `renderMessageExtra(message)` —
  obsah pod odpovědí asistenta (nad palci); u otázky ani u chybové bubliny se nevolá.
- `SmableAiLabels` má povinný klíč `answered` (oznámení čtečce, že odpověď dorazila) a `updatedAt`
  konverzace je ISO 8601 s posunem (např. `2026-10-23T09:15:00+02:00`); jiný tvar spadne do „Starší“.
- `SmableAiLabels` má povinné klíče widgetu `collapse`, `dock`, `openConversation` a mikrofonu
  `dictate`, `stopDictation`, `listening`.
- **Nové exporty** `groupConversations(items, now, weekStartsMonday = true)` (Dnes / Tento týden /
  Starší podle místního kalendáře), `SMABLE_AI_MAX_CHARS`, `SMABLE_AI_COUNTER_FROM` a typy `SmableAiMessageData`,
  `SmableAiConversationData`, `SmableAiLabels`, `SmableAiSource`, `SmableAiHelpLink`,
  `SmableAiErrorKind`, `SmableAiFeedback`, `SmableAiConversationGroup`, `SmableAiCapabilitySection`,
  `SMABLE_AI_PANEL_WIDTH`, `SMABLE_AI_DESKTOP_QUERY`, `SmableAiWidgetContext`, `SmableAiWidgetContextValue`,
  `SmableAiWidgetPlacement`.

## 0.23.0 — 2026-10-22

### 🧲 Hromadné akce jen v plovoucí liště, čára při přetahování sloupců

- **`SelectionBar`** se vykresluje jako plovoucí lišta dole (stejná jako `BulkActionsBar`), ne jako
  pruh nad tabulkou — ten odsouval tabulku a při rolování nebyl vidět. API beze změny; `label` je
  text za počtem („5 vybráno“). Stránka s vybranými řádky si má přidat rezervu dole (`pb-24`).
- **`SelectionAction`** má vzhled pro tmavou lištu (dřív bílé tlačítko pro světlý pruh).
- **`BulkActionsBar`** se na úzkém displeji zalomí (`max-width: calc(100vw - 2rem)`) místo
  přetečení z okna.
- **`DataTable` s `draggableColumns`** ukazuje při přetahování sloupce svislou čáru na straně cílového
  sloupce, kam sloupec dopadne (přes hlavičku i buňky). Dřív se spoléhalo na `:hover`, který se během
  HTML5 drag neaktualizuje, takže nebylo vidět nic. Logika je v interním
  `column-reorder.ts` (`columnDropSide`, `moveColumn`) s testy, ven se neexportuje.
- **`getDateRange`** počítá kalendářní dny — stejná oprava jako 0.17.4 (předvolby kolem změny času).

## 0.22.2 — 2026-12-05

### 🌬️ Pokladna: stavební prvky vzdušné pokladny (Smable Air)

Všechno je volitelné — bez nových props se dosavadní komponenty kreslí beze změny.

- `PosItemTile`: nová volba `tone="soft"` — dlaždice vzdušné pokladny. Jemný tón barvy z backoffice (18 % na bílém,
  každý kanál `255 − (255 − c) × 0,18`), tmavý text, název nahoře nejvýš na dva řádky, cena dole vlevo bez „Kč“,
  pevně 112 px / radius 20 (`compact` = telefon 96 px / 18) bez ohledu na `size`. Odznak počtu vpravo nahoře,
  na telefonu vpravo dole u ceny. Fotodlaždice a štítek skladu fungují dál (odznak u nich jako v 0.22.1).
  Výchozí `tone="solid"` = plná barva jako dosud.
- Nová čistá funkce `softTint(hex)` — jemný tón barvy; neplatná barva vrací `null`.
- `PosCartRow`: nová volba `variant="airy"` — řádek 56 px, − (počet v kolečku) + vždy vidět (u posledního kusu koš),
  název 17 px na dva řádky, cena vpravo. Výchozí `classic` beze změny.
- Nová komponenta `PosCategoryStrip` — vodorovně posuvný pruh kategorií (chipy 56 px, `compact` 44 px), vybraný
  `neutral-900` s bílým textem, přechod do pozadí na pravém okraji, tlačítka s `aria-pressed`.
- Nová komponenta `PosStatusPill` — stavová pilulka hlavičky: tečka (ok / warning / error), text a šipka; tlačítko
  s `aria-haspopup` a `aria-expanded` pro okno Stav.
- Nová komponenta `PosModeButton` — režim zadávání jako ikona s popiskem (76 × 56 px), `compact` = jen ikona 44 px
  s `aria-label`; vybraný `neutral-900`.
- `PosActionButton`: nové varianty `soft` (šedé, tmavý text — Uložit účet), `softDanger` (šedé, červený text — Zrušit
  účet) a `pay` (Zaplatit: popisek vlevo, částka vpravo) a volba `size` `sm` / `md` / `lg` (56 / 52–60 / 64 px).
  Dosavadní varianty beze změny.
- `PosTabBar`: nová volba `variant="airy"` — hlavní navigace vzdušné pokladny (vybraná záložka bílá se stínem, odznak
  počtu vždy tyrkysový). Výchozí `classic` beze změny.
- Nová komponenta `PosBottomNav` — spodní navigace na telefonu (ikona s popiskem, vybraná tyrkysově, volitelný odznak
  počtu, bezpečná zóna dole).
- `PosSearchInput`: nová volba `variant="airy"` (bílá pilulka 56 px, `compact` 44 px, křížek „Vymazat hledání“),
  `onFocus` a `tabIndex`. Výchozí `classic` beze změny.
- `PosCategoryItem`: nová volba `variant="airy"` — kategorie ve sloupci ve vzhledu chipu (56 px, vybraná `neutral-900`).
- `PosItemTile`: nová volba `icon` (jen `tone="soft"` bez obrázku) — ikona vlevo dole místo ceny pro složku a Zpět.
- Export `STATUS_DOT` (třídy teček stavu) pro řádky okna Stav.
- `PosCartRow`: nová volba `detail` — druhý řádek pod názvem (přísady jídla), u `classic` i `airy`; bez ní beze změny.
- `PosSheet`: nová volba `placement="center"` — okno uprostřed obrazovky (tablet, počítač) místo panelu zdola;
  výchozí `bottom` beze změny.

## 0.22.1 — 2026-11-27

### 🧾 Pokladna: prvky ze Smable Air (krok 1)

- `PosItemTile` v2: nová volba `count` — tmavý odznak s počtem kusů v účtu. Na barevné dlaždici dole vlevo u ceny,
  se štítkem skladu nad ním (název pak na dva řádky), na dlaždici s obrázkem vpravo nahoře. Bez `count` se dlaždice kreslí beze změny.
- `PosCartRow`: nová volba `last` — místo − červený koš („Odebrat …“), když ubrání řádek odebere. Výchozí `false`.
- Nová komponenta `PosPayMethodButton` — velké teal tlačítko hlavního způsobu platby (Kartou / Hotově),
  varianta `compact` pro telefon.
- `PosTabBar`: záložka může mít `count` — odznak s počtem vedle popisku (Účty · počet otevřených účtů). Bez `count` beze změny.

## 0.22.0 — 2026-10-14

### 🧩 `PosItemTile` v2 (`size`)

- Nová volba `size` (`xs` / `s` / `l`) kreslí dlaždici v2: výška 96 / 120 / 148 px, fotka přes celou dlaždici s gradientem pod
  textem, celý obrázek na bílé kartě s proužkem barvy, tučná cena a štítek skladu (`stockLevel` `ok` / `low` / `out`).
- Pevná mezera mezi číslem a jednotkou v názvu („0,33 l“).
- Ve v2 `stock: ''` (nebo `null`) štítek skladu nevykreslí; v 0.21 `''` znamenalo prázdný řádek.
- Nové exportované typy `TileSize` a `StockLevel`.
- Bez `size` se dlaždice kreslí beze změny jako v 0.21.

## 0.21.0 — 2026-10-14

### 🖼️ `PosItemTile`: obrázek, sklad a skrytá cena

- Nové volitelné props `image` + `imageFit` (`cover` / `contain`) — `cover` vyplní celou dlaždici a název je
  na pruhu přes něj, `contain` ukáže celý obrázek nad pruhem s názvem (max 2 řádky). Když se obrázek nenačte, dlaždice vypadá jako bez něj.
- `stock` — řádek skladu vlevo dole (`null` = vypnutý, `''` = prázdný řádek), `showPrice` — skrytí ceny.
  Webová pokladna podle nich kreslí tlačítka podle nastavení okruhu (jako gitpos).
- Bez nových props se dlaždice vykresluje beze změny.

## 0.20.0 — 2026-10-13

### 🧭 `PosCategoryItem`: ikona a popis stavu

- Nové volitelné props `icon` (např. lucide 20 px, barva přes `currentColor`) a `description`
  (druhý řádek, zkrácený na jeden řádek). Webová pokladna z nich skládá navigaci Nastavení
  („Tiskárna · Epson · 192.168.1.50“).
- Bez nových props se položka vykresluje beze změny.

### 📱 `PosTabBar`: záložky přes celou šířku

- Nová volba `fluid` — lišta zabere celou šířku rodiče a záložky jsou stejně široké (pokladna na výšku,
  čtyři záložky na 390 px). Bez `fluid` beze změny.

## 0.19.1 — 2026-10-12

### 🌊 `FlowFunnel`: popisky tenkých větví se nepřekrývají

- Sousední větve skládané pod sebe měly mezi sebou jen 16 px, takže u tenkých větví (např. samé
  nuly nebo 8 drobných větví pod jedním uzlem) se jejich popisky překrývaly. Středy sousedů jsou
  teď od sebe aspoň o výšku popisku (36 px, s poznámkou `hint` o 15 px víc).

## 0.19.0 — 2026-10-12

### 🌊 `FlowFunnel` — funnel ve stylu Sankey

- **Nová komponenta `FlowFunnel`** — karta s nadpisem, popiskem vpravo, SVG tokem a poznámkou pod
  grafem. Hlavní pás (`root`) se dělí na větve; neutrální větve jdou nahoru, primární (konverze)
  dolů, jediné dítě pokračuje rovně. Samostatné uzly bez pásu (`side`) vlevo nahoře. Procenta:
  root a side z `base`, ostatní z rodiče. Tloušťka pásu úměrná hodnotě, nejméně 3 px.
- **Nový export `layoutFlowFunnel(input, size)`** — čistá funkce s geometrií (pásy, uzly, popisky),
  použitelná i pro vlastní vykreslení.
- Tmavý režim přes tokeny `brand` / `neutral`; skrytý seznam uzlů pro čtečky obrazovky; na úzkém
  displeji se graf posouvá do strany (min. šířka 640 px).

## 0.18.1 — 2026-10-12

### 🧭 `NavItem.exact` platí i pro koncové položky

- V 0.18.0 `exact` ovlivňoval jen položky s podpoložkami — koncové položky sidebaru se vždy
  zvýrazňovaly jen při přesné shodě cesty. Teď `exact` platí pro obě: výchozí hodnota je `true`
  u koncové položky a `false` u položky s podpoložkami, takže bez nastavení se nic nemění.
  `exact: false` na koncové položce ji nechá svítit i na podstránkách (`/leads` na `/leads/42`).
- **Nový export `isNavItemSelected(pathname, item)`** — pravidlo zvýraznění položky včetně výchozí
  hodnoty `exact`; `SidebarNav` ho používá pro obě úrovně.

## 0.18.0 — 2026-10-12

### 🧭 Společný rail interních aplikací

- **Nový export `INTERNAL_APPS` + `internalRailApps(current, role)`** — seznam interních nástrojů
  (Board, CRM, Helpdesk, Marketing, Mailbox, Workstation) s adresami a rolemi. Funkce vrací hotové
  `AppRailApp[]` pro `AppShell`: jen živé aplikace, kam role smí, v jednotném pořadí; aktuální
  aplikace je v seznamu vždy, s `href: '/'`. Rail se tím přestane lišit aplikace od aplikace.
- **`NavItem.exact`** + třetí parametr `isNavItemActive(pathname, href, exact)` — položka svítí jen
  při přesné shodě cesty. Výchozí chování beze změny.
- **`npm test`** — testy v Node (`node:test`), zatím pro seznam aplikací a `isNavItemActive`.
## 0.17.4 — 2026-10-22

### 🕒 Předvolby období kolem změny času

Žádná změna API.

- **`getDateRange`** počítá kalendářní dny místo `± 86 400 000 ms`. Den změny času má 23 nebo
  25 hodin, takže dřív „Dnes“ 25. 10. končilo ve 22:59:59, 29. 3. až v 0:59:59 dalšího dne
  a „Včera“ a „Minulý týden“ na jaře začínaly ve 23:00 předchozího dne — u API, které bere jen
  datum, o celý den dřív. Nově má i volitelný druhý parametr `now` (pro testy).
- `getDateRange` a `DatePreset` žijí v `date-range.ts`; `DateRangePicker` je dál exportuje.

## 0.17.3 — 2026-10-11

### 📱 Opravy na mobilu (z auditu app.smable.cz na 390 px)

Žádná změna stávajícího API, jen opravy a jeden nový export.

- **StatusTabs** — když se záložky nevejdou do šířky, přepnou se na `select` se stejnými názvy
  a počty (šířku měří skrytá kopie záložek, takže se nepřepínají sem a tam). Nový nepovinný
  prop `label` je přístupný název selectu, výchozí „Filtr“. Na širokém displeji beze změny.
- **Rozbalovací menu Export, ExportMenu, Sloupce a Hustota** nevyjedou z okna: menu se zarovná
  k té hraně tlačítka, kde je místo, a má `max-width: calc(100vw - 1rem)`. Dřív na telefonu
  přetékalo doleva a stránka šla posouvat do strany.
- **Nový export `useMenuAlign(open, anchorRef, menuWidth)`** — vrací `'left' | 'right'`, ke které
  hraně spouštěcího prvku menu zarovnat. Pro vlastní rozbalovací menu v konzumentech.
- **SmableDrawer** — stín má jen otevřený panel. Zavřený panel vysunutý mimo obrazovku vrhal
  stín, který na mobilu prosvítal u pravého okraje.
- **Pagination a stránkování DataTable** — „z“ v „Zobrazeno 1–10 z 10“ je svázané pevnou mezerou,
  takže nezůstane samo na konci řádku.

## 0.17.2 — 2026-10-08

### 🔒 Bezpečnostní a funkční hotfix (z auditu knihovny)

Žádná změna API, jen opravy. Doporučeno nasadit u všech konzumentů s `DataTable` / `DataTableExport`.

- **XSS v tisku tabulky** — `printTable` vkládal název, hlavičky i hodnoty buněk do HTML okna bez
  escapování. Jméno zákazníka nebo položky s HTML značkami se v okně tisku spustilo jako kód
  (stejný origin jako aplikace). Teď se vše escapuje.
- **CSV formula injection** — buňky začínající `=`, `+`, `-`, `@`, TAB nebo CR dostanou prefix `'`,
  aby je Excel nespustil jako vzorec. Čísla (`-120`, `+420 777 …`, `-1 250,50`) zůstávají beze změny.
- **Input / Select / Textarea — porušené pravidlo hooků**: `useId()` se volal jen ve větvi
  `floating`. Při změně varianty přes `FieldVariantProvider` mezi rendery React spadl.
- **Input / Select / Textarea (varianta default)** — štítek je teď propojený s polem
  (`htmlFor`/`id`, vlastní `id` z props se respektuje), chyba má `id` a pole `aria-invalid` +
  `aria-describedby`. Čtečky obrazovky dřív pole bez názvu oznamovaly jako „editovatelný text“.
- **DataTable „Více filtrů“** nefungovalo, pokud rodič neřídil `showColumnFilters` (výchozí `false`
  přebilo vnitřní stav). Teď funguje neřízeně i řízeně; `onShowColumnFiltersChange` se volá vždy.
- **DataTable stránkování** zmizelo, když si uživatel zvolil menší stránku než `pageSize` z propu
  (např. 10 z 20 při 15 řádcích) — řádky 11–15 nešly zobrazit.
- **`type="button"`** doplněn ke 27 tlačítkům (DataTable, Pagination, menu exportu a sloupců,
  StatusTabs, ViewToggle, DateRangePicker, SearchBar, lišty výběru, AlertBanner, EmptyState,
  app-shell). Uvnitř `<form>` dřív odesílaly formulář.
- **Přístupné názvy ikonových tlačítek** — stránkování (nové `labels.previousPage` /
  `labels.nextPage` v DataTable, aktivní stránka má `aria-current`), vymazání hledání, zrušení
  výběru, zavření upozornění, ViewToggle (+ `aria-pressed`), filtry, Export / Sloupce / Hustota
  na mobilu, aplikace v AppRail a mobilním přepínači, položky sbaleného sidebaru.
  Vyhledávací pole má `aria-label` podle placeholderu.

## 0.17.1 — 2026-10-07

### 🐛 Oprava: vrácena změna z 0.14.1, která chyběla v 0.15.0–0.17.0

Verze 0.14.1 vyšla z větve `release/0.14` a do `main` se nikdy nespojila, takže 0.15.0,
0.16.x i 0.17.0 v `ListPageHeader` nemají akce na mobilu pod „⋯“ a export menu nemají
`aria-haspopup`/`aria-expanded`. Konzument, který z 0.14.1 přešel na 0.17.0, by o ně přišel.
0.17.1 = 0.17.0 + změny z 0.14.1 (popis níže).

## 0.17.0 — 2026-10-06

### ✨ `DataTable` — hromadný výběr, lepivá hlavička, hustota

Převzato z `@praguebestcz/upsearch-ui` 0.6.0 (vzory PatternFly *bulk selection* a Pencil & Paper
*enterprise data tables*), přepsáno na Smable tokeny a API nad TanStack `rowSelection`.
Všechny nové propy jsou volitelné; bez nich se tabulka chová jako dřív (až na opravy níže).

| Prop | K čemu |
|---|---|
| `getRowId` | klíč výběru podle id místo indexu řádku — **u `manualPagination` předávej vždy**, jinak výběr nepřežije přestránkování ani nové načtení |
| `canSelectRow` | řádek, který nejde vybrat, má zaškrtávátko zakázané a tooltip s důvodem (`labels.rowNotSelectable`) |
| `bulkSelectMenu` (default `true`) | šipka u zaškrtávátka v hlavičce: *Stránku (N)* / *Vše podle filtru (N)* / *Zrušit výběr* |
| `selectionScope` (default `'filter'`) | co vybere klik do hlavičky — celý filtr napříč stránkami (dosavadní chování), nebo jen stránku |
| `allFilteredCount` + `onSelectAllFiltered` | výběr napříč filtrem při `manualPagination`; bez nich se nabízí jen stránka |
| `rangeSelect` (default `true`) | Shift + klik označí rozsah na stránce |
| `stickyHeader` + `maxBodyHeight` | hlavička drží při svislém posunu |
| `density` / `onDensityChange` / `densityToggle` | výška řádku `compact` / `normal` / `relaxed`; `normal` = dosavadní |
| `hasFilters`, `emptyFilteredTitle`, `emptyFilteredDescription`, `onClearFilters` | prázdno kvůli filtru má vlastní text a tlačítko „Zrušit filtry" |
| `announceSelection` (default `true`) | změna výběru jde čtečce do `aria-live` |
| `labels` | všechny nové texty jdou přeložit (konzumenti v angličtině) |

Nové exporty: `DataTableBulkSelect`, `DataTableDensityMenu`, `DATA_TABLE_DENSITY_CLASS`,
typy `DataTableDensity`, `DataTableDensityLabels`, `DataTableLabels`.

#### Opravy, které se projeví i bez nových propů

- Zaškrtávátko v hlavičce má **mezistav**, když je vybraná jen část řádků. Dřív ukazovalo prázdno.
- Prázdný stav se roztáhne přes **všechny viditelné sloupce** — `colSpan` počítal `columns.length`
  bez sloupce výběru a se skrytými sloupci.
- **Klikací řádek jde otevřít z klávesnice** (Tab + Enter / mezerník) a má viditelný fokus.
- Hlavička řazeného sloupce nese `aria-sort`.
- Klik na `label`, `select`, `textarea` nebo položku nabídky v řádku už nespustí `onRowClick`
  (dřív se hlídalo jen `button`, `input`, `a`).
- Zaškrtávátka výběru jsou `Checkbox` z balíčku místo nativního `<input>`, takže sedí i v tmavém režimu.

### ✨ `Checkbox` — `disabled`, `aria-label`, role

- `disabled` mění okraj i výplň, ne jen průhlednost, takže zakázané pole jde poznat i v tmavém režimu.
- Nové propy `aria-label`, `title`, `className`; tlačítko má `role="checkbox"` a `aria-checked`
  (`mixed` pro `indeterminate`) — dřív ho čtečka hlásila jako tlačítko bez stavu.
- `onChange` dostává `MouseEvent` (zpětně kompatibilní) — kvůli Shift + klik.
## 0.14.1 — 2026-09-29

### ✨ `ListPageHeader` — akce na mobilu pod „⋯“

Na úzkém displeji se v hlavičce seznamu tlačítka (Export, Import, Přidat) lámala na dva
řádky a přetékala. Pod breakpointem `sm` teď hlavička ukáže vedle nadpisu jen kompaktní
„+“ (`onAdd`, `aria-label` = `addLabel`) a tlačítko **„⋯“**, které rozbalí panel s obsahem
`actions` pod sebou na plnou šířku. Na `sm+` beze změny.

- Sbaluje se jen při **dvou a více** akcích (`actions` + `onAdd`, fragmenty se rozbalí);
  jediná akce zůstává jako dřív.
- `actions` se renderují jen jednou (panel je na mobilu jen jinak nastylovaný kontejner),
  takže vnořené dropdowny (`DataTableExport`, `ExportMenu`) i skryté file inputy fungují.
- Panel se zavře klikem mimo, Escape (fokus zpět na „⋯“) nebo klikem na akci; klik na
  prvek s `aria-haspopup`/`aria-expanded` (vnořené menu) ho nezavře.
- Nový volitelný prop `moreLabel` (výchozí „Další akce“) pro `aria-label` tlačítka „⋯“.
- `DataTableExport`, `ExportMenu` a `SmableActionsMenu` mají na spouštěči
  `aria-haspopup="menu"` a `aria-expanded`.

## 0.13.0 — 2026-08-26

### 🎉 New: `ConfirmDialog`

Suite neměla sdílené potvrzení destruktivní akce. Konzumenti to řešili buď nativním
`confirm()` (v `app.smable.cz` 13 souborů), nebo vůbec — audit tam našel pět míst, kde
se nevratně mazalo na jeden klik: stůl, sekce stolů, pozice zaměstnance, naplánovaná
směna a poznámka ke dni.

`ConfirmDialog` je náhrada za `confirm()`, která navíc unese to, co nativní dialog neumí:

| Prop | K čemu |
|---|---|
| `description` | co se stane a že to nejde vzít zpět |
| `busy` | akce běží — tlačítka zamrznou, Escape ani klik na pozadí dialog nezavřou |
| `error` | chyba z posledního pokusu; dialog zůstane otevřený a ukáže ji |
| `tone` | `danger` (výchozí) nebo `default` pro nedestruktivní potvrzení |

Fokus jde po otevření na **Zrušit**, ne na potvrzení — u nevratné akce nemá Enter omylem
potvrdit. Role je `alertdialog`, renderuje se portálem do `body` jako `SmableDrawer`.

`confirmLabel` a `cancelLabel` jsou povinné a nemají výchozí hodnotu: konzumenti jsou
vícejazyční a natvrdo psaná čeština by se protekla do anglického UI.

### ✨ `SmableButton` — varianta `danger`

Solidní červené tlačítko pro potvrzení destruktivní akce. Doteď si ho konzumenti skládali
ručně přes `variant="ghost"` + `className="text-red-600 …"`.

> Poznámka: verze 0.11.0–0.12.1 nemají v tomhle souboru záznam.

## 0.10.0 — 2026-08-17

### 🎉 New: čtecí typografická škála

Preset měl jedinou škálu písma, laděnou na hutné aplikační UI — `base` je 14 px,
`3xl` 24 px. Na tabulky a formuláře sedí, na plochy, které se čtou odshora dolů,
je malá: nápověda měla tělo článku 14 px a nadpis 24 px, takže hierarchie byla plochá
a delší text se špatně četl.

Přibývá **samostatná čtecí sada**. Aplikační škála se nemění, dashboardy tím nejsou
dotčené — čtecí plocha si o větší stupně řekne sama.

| Třída | Velikost | Řádkování | K čemu |
|---|---|---|---|
| `text-prose` | 16 px | 28 px | tělo souvislého textu |
| `text-prose-lead` | 18 px | 30 px | perex, úvodní odstavec |
| `text-title-sm` | 22 px | 28 px | nadpis 3. úrovně |
| `text-title` | 28 px | 34 px | nadpis 2. úrovně |
| `text-title-lg` | 34 px | 40 px | nadpis stránky / článku |
| `text-display` | 44 px | 48 px | hero |

Míru řádku (délku řádku) preset neřeší — patří ke konkrétnímu layoutu. Pozor na `ch`:
u Interu je `ch` šířka nuly (~0,63 em), takže `max-w-[70ch]` vyjde přes 700 px a sloupec
o šířce 700 px vůbec neomezí. Na čtecí sloupec používejte `rem` (~38 rem ≈ 71 znaků).


## 0.9.1 — 2026-08-12

### 🐛 Oprava: floating label se překrýval s placeholderem

`Input` a `Textarea` ve variantě `floating` nastavovaly `placeholder=" "`
jako CSS trik pro `:placeholder-shown` — jenže zápis byl **před** `{...rest}`,
takže skutečný placeholder z propsů ho přebil. Prázdné pole pak splňovalo
`:placeholder-shown`, label klesl doprostřed a sedl si přesně na text
placeholderu.

Nově: když je předaný neprázdný `placeholder`, label zůstává trvale nahoře
a místo uprostřed pole patří placeholderu. Bez placeholderu se chování
nemění. `placeholder` je nově součástí typů floating variant (dřív byl
typem zakázaný, ale za běhu prošel).


## 0.6.0 — 2026-06-24

### 🎉 New: App Shell (dvouúrovňový Platform Rail)

Port levého menu z `upsearch-ui` → základ `PlatformShell` (Platform Rail).
Dvouúrovňový shell: `AppRail` (ikonová lišta produktů) + `Sidebar` (panel
sekcí) + obsah. Router-agnostic (link se injektuje propou), collapse s
hover-peek, mobilní drawer, rekurzivní položky s badge a auto-expandem.

```tsx
<AppShell
  pathname={location.pathname}
  linkComponent={RouterLink}
  apps={apps}
  appTitle="Admin"
  items={navItems}
  brand={<Logo />}
  railAccount={<SidebarPinToggle />}
>
  <Outlet />
</AppShell>
```

Nové exporty: `AppShell`, `AppRail`, `Sidebar`, `SidebarNav`,
`SidebarProvider`, `useSidebar`, `SidebarPinToggle`, `DefaultShellLink`,
`Tooltip*`, `isNavItemActive`; typy `NavItem`, `AppRailApp`, `ShellLink`.

- Barva menu jede přes `brand` token (teal) — preset doplněn o
  `brand.DEFAULT/light/dark/muted`.
- Nová (optional) peer dependency: `@radix-ui/react-tooltip` (collapsed fly-out).

## 0.5.0 — 2026-05-22

### 🎉 New: `Badge` primitive

Generic chip pro stage / status / score / severity. Konzumenti (CRM lead
stage, helpdesk ticket status, …) si mapují business hodnoty na tone
v thin wrapperu na své straně.

```tsx
<Badge tone="emerald">Vyhráno</Badge>
<Badge tone="red" size="sm" icon={<AlertOctagon className="w-3 h-3" />}>
  Kritické
</Badge>
```

Props:
- `tone` — `neutral | blue | cyan | purple | pink | amber | orange | emerald | red | brand` (default `neutral`)
- `size` — `sm | md` (default `md`)
- `icon` — optional `ReactNode` (rendered před children)
- `children` — text

Cíl: nahradí ad-hoc badges v CRM (LeadStageBadge, LeadScoreBadge, ChurnBadge)
a helpdesk (TicketStatusBadge / TicketPriorityBadge / TicketSlaBadge).
Konzument vytvoří thin wrapper s mapping (`stage → tone`).

## 0.4.1 — 2026-04-21

### 🐛 Fix: `size` a `trailing` nyní fungují i bez explicitní `variant`

0.4.0 FieldVariantContext slibovalo floating-default uvnitř drawera,
ale props jako `size="medium"` nebo `trailing` byly typově deklarované
jen na `FloatingInputProps` v diskriminované unii. To znamenalo, že
konzument stejně musel psát `variant="floating"` pokaždé, když chtěl
kompaktnější pole nebo ikonu na pravé straně — i když byl v drawer
kontextu.

Přesunuto do base propů:
- `Input`: `size`, `trailing`
- `Select`: `size`
- `Textarea`: `size`

Default varianta tyto propy tiše ignoruje (neleakují do DOM).
Floating varianta je používá stejně jako dřív.

Výsledek — uvnitř `SmableDrawer` stačí:
```tsx
<Input size="medium" label="Název" ... />
<Select size="medium" label="Kategorie" ...>...</Select>
```

Žádné `variant="floating"` potřeba.

## 0.4.0 — 2026-04-20

### ✨ New: `FieldVariantContext`

`SmableDrawer` nyní automaticky přepíná `Input`, `Select` a `Textarea`
do floating varianty pro všechny children — bez nutnosti na každém
poli psát `variant="floating"`.

Pod kapotou je nový `FieldVariantProvider` (+ hook `useFieldVariant`),
který `Input`/`Select`/`Textarea` čtou když prop `variant` není
explicitně předán.

```tsx
// Před 0.4.0 — každý input musel mít explicitní variant
<SmableDrawer open={open} onClose={...}>
  <Input variant="floating" label="Název" ... />
  <Select variant="floating" label="Kategorie" ...>...</Select>
</SmableDrawer>

// Od 0.4.0 — floating je default uvnitř drawera
<SmableDrawer open={open} onClose={...}>
  <Input label="Název" ... />
  <Select label="Kategorie" ...>...</Select>
</SmableDrawer>
```

Explicitní `variant="default"` uvnitř drawera funguje jako opt-out.
Mimo drawer se chování nemění — default zůstává label-above.

Použití v jiných kontextech (auth stránky, onboarding…):

```tsx
import { FieldVariantProvider } from '@smable/ui'

<FieldVariantProvider variant="floating">
  {/* všechny Input/Select/Textarea uvnitř jsou floating */}
</FieldVariantProvider>
```

## 0.3.0 — 2026-04-18

### ⚠️ BREAKING CHANGES

`SmableInput`, `SmableSelect` a `SmableTextarea` byly **odstraněny**
a sloučeny do shared primitivů `Input`, `Select` a `Textarea`
s novým propem `variant: 'default' | 'floating'`.

Důvod: prefix `Smable*` vznikl historicky z doby, kdy komponenty
žily vedle raw HTML ve `app.smable.cz`. V samostatném balíčku
`@smable/ui` je prefix redundantní a paralelní existence dvou
primitivů pro stejnou věc (label-above vs. floating label) byla
matoucí. Jeden primitiv s `variant` propem je čistší.

### Migrace (pro konzumenty)

```diff
- import { SmableInput, SmableSelect, SmableTextarea } from '@smable/ui'
+ import { Input, Select, Textarea } from '@smable/ui'

- <SmableInput label="Email" type="email" value={v} onChange={...} />
+ <Input variant="floating" label="Email" type="email" value={v} onChange={...} />

- <SmableSelect label="Segment" value={v} onChange={...}>…</SmableSelect>
+ <Select variant="floating" label="Segment" value={v} onChange={...}>…</Select>

- <SmableTextarea label="Poznámka" rows={5} value={v} onChange={...} />
+ <Textarea variant="floating" label="Poznámka" rows={5} value={v} onChange={...} />
```

### Chování proopů

Floating varianta si zachovává všechny propy původních `Smable*`
komponent (`label`, `error`, `size: 'medium' | 'large'`, `trailing`
u Inputu). `required` nyní generuje `*` za floating labelem
(dříve to dělal volající).

Default varianta je beze změny (původní lightweight `Input`/`Select`/`Textarea`).

### Dotčené konzumenty

- `app.smable.cz` — 22 výskytů `SmableInput/Select/Textarea` na ~5 místech (auth, onboarding). Vyžaduje migraci.
- `partner.smable.cz` — 49 výskytů na ~6 místech (auth, lead form, profile). Vyžaduje migraci.
- `styleguide.smable.cz` — migrace provedena spolu s 0.3.0 releasem.

### Beze změny

- `SmableButton`, `SmableDrawer`, `SmableActionsMenu`, `SmableDatePicker`
  zůstávají nadále pod `Smable*` prefixem (nemají „lightweight twin",
  který by dával smysl sloučit).

---

## 0.2.0 — 2026-04-18

Big bump — všechny sdílené primitivy z `app.smable.cz` a `partner.smable.cz`
přesunuty do `@smable/ui`.

- Přidáno: `AlertBanner`, `BulkActionsBar`, `Checkbox`, `DataTable`,
  `DataTableExport`, `DateRangePicker`, `EmptyState`, `ExportMenu`,
  `HeroCard`, `IconSelect`, `Input`, `KanbanBoard`, `ListPageHeader`,
  `LoadingOverlay`, `Pagination`, `QuickActions`, `SearchBar`,
  `SectionTitle`, `Select`, `SelectionBar`, `StatusTabs`, `Textarea`,
  `Toggle`, `ViewToggle`
- Přidáno: `normalize`, `smartMatch`, `smartFilter` (Czech diacritics-safe search)
- Přidáno: optional peer deps (`@tanstack/react-table`, `file-saver`,
  `jspdf`, `jspdf-autotable`, `react-tailwindcss-datepicker`, `xlsx`)

## 0.1.0 — 2026-04-17

Initial release — `SmableButton`, `SmableInput`, `SmableSelect`,
`SmableTextarea`, `SmableDatePicker`, `SmableDrawer`, `SmableActionsMenu`
+ tailwind preset.
