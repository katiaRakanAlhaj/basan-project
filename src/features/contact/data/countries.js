/**
 * Country list for the "Country of Headquarters" dropdown.
 * Only ISO codes are stored here: the browser writes each country's name
 * in the current language (English or Arabic) with Intl.DisplayNames.
 * The ISO code (e.g. "SA") is what is sent to the backend.
 */

const COUNTRY_CODES = (
  "AF AL DZ AD AO AG AR AM AU AT AZ BS BH BD BB BY BE BZ BJ BT BO BA BW BR BN BG BF BI " +
  "CV KH CM CA CF TD CL CN CO KM CG CD CR CI HR CU CY CZ DK DJ DM DO EC EG SV GQ ER EE SZ " +
  "ET FJ FI FR GA GM GE DE GH GR GD GT GN GW GY HT HN HK HU IS IN ID IR IQ IE IT JM JP JO " +
  "KZ KE KI XK KW KG LA LV LB LS LR LY LI LT LU MO MG MW MY MV ML MT MH MR MU MX FM MD MC " +
  "MN ME MA MZ MM NA NR NP NL NZ NI NE NG KP MK NO OM PK PW PS PA PG PY PE PH PL PT PR QA " +
  "RO RU RW KN LC VC WS SM ST SA SN RS SC SL SG SK SI SB SO ZA KR SS ES LK SD SR SE CH SY " +
  "TW TJ TZ TH TL TG TO TT TN TR TM TV UG UA AE GB US UY UZ VU VA VE VN YE ZM ZW"
).split(" ");

const FIRST = "SA"; // Saudi Arabia shown first

/** [{ code: "SA", name: "Saudi Arabia" | "المملكة العربية السعودية" }, ...] sorted by name */
export const getCountryOptions = (lang = "en") => {
  const names = new Intl.DisplayNames([lang], { type: "region" });
  const options = COUNTRY_CODES.map((code) => ({ code, name: names.of(code) ?? code }));

  options.sort((a, b) => {
    if (a.code === FIRST) return -1;
    if (b.code === FIRST) return 1;
    return a.name.localeCompare(b.name, lang);
  });

  return options;
};
