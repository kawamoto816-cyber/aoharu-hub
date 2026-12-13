import type { NobelField } from "../types";
import type { NobelEn } from "./types";
import { EINSTEIN_EN } from "./einstein";
import { YUKAWA_EN } from "./yukawa";
import { HERZBERG_EN } from "./herzberg";
import { SUTHERLAND_EN } from "./sutherland";
import { COOPER_EN } from "./cooper";
import { BARDEEN_EN } from "./bardeen";
import { SCHRIEFFER_EN } from "./schrieffer";
import { TOMONAGA_EN } from "./tomonaga";
import { KROGH_EN } from "./krogh";
import { NERNST_EN } from "./nernst";
import { SODDY_EN } from "./soddy";
import { ASTON_EN } from "./aston";
import { BOHR_EN } from "./bohr";
import { HILL_EN } from "./hill";
import { MEYERHOF_EN } from "./meyerhof";
import { SIEGBAHN_EN } from "./siegbahn";
import { PREGL_EN } from "./pregl";
import { INSULIN_EN } from "./insulin";
import { EINTHOVEN_EN } from "./einthoven";
import { FRANCK_EN } from "./franck";
import { GHERTZ_EN } from "./ghertz";
import { ZSIGMONDY_EN } from "./zsigmondy";
import { PERRIN_EN } from "./perrin";
import { SVEDBERG_EN } from "./svedberg";
import { COMPTON_EN } from "./compton";
import { CTRWILSON_EN } from "./ctrwilson";
import { WIELAND_EN } from "./wieland";
import { WINDAUS_EN } from "./windaus";
import { RICHARDSON_EN } from "./richardson";
import { NICOLLE_EN } from "./nicolle";
import { BROGLIE_EN } from "./broglie";
import { EIJKMAN_EN } from "./eijkman";
import { HOPKINS_EN } from "./hopkins";
import { HARDEN_EN } from "./harden";
import { RAMAN_EN } from "./raman";
import { LANDSTEINER_EN } from "./landsteiner";
import { HFISCHER_EN } from "./hfischer";
import { WARBURG_EN } from "./warburg";
import { BOSCH_EN } from "./bosch";
import { BERGIUS_EN } from "./bergius";
import { HEISENBERG_EN } from "./heisenberg";
import { LANGMUIR_EN } from "./langmuir";
import { SHERRINGTON_EN } from "./sherrington";
import { ADRIAN_EN } from "./adrian";
import { SCHRODINGER_EN } from "./schrodinger";
import { DIRAC_EN } from "./dirac";
import { MORGAN_EN } from "./morgan";
import { UREY_EN } from "./urey";
import { WHIPPLE_EN } from "./whipple";
import { CHADWICK_EN } from "./chadwick";
import { JOLIOTCURIE_EN } from "./joliotcurie";
import { SPEMANN_EN } from "./spemann";
import { HESS_EN } from "./hess";
import { CANDERSON_EN } from "./canderson";
import { DEBYE_EN } from "./debye";
import { DALE_EN } from "./dale";
import { DAVISSON_EN } from "./davisson";
import { GPTHOMSON_EN } from "./gpthomson";
import { HAWORTH_EN } from "./haworth";
import { KARRER_EN } from "./karrer";
import { SZENTGYORGYI_EN } from "./szentgyorgyi";
import { HEYMANS_EN } from "./heymans";
import { KUHN_EN } from "./kuhn";
import { LAWRENCE_EN } from "./lawrence";
import { BUTENANDT_EN } from "./butenandt";
import { RUZICKA_EN } from "./ruzicka";
import { DOMAGK_EN } from "./domagk";
import { HEVESY_EN } from "./hevesy";
import { STERN_EN } from "./stern";
import { DAM_EN } from "./dam";
import { DOISY_EN } from "./doisy";
import { ERLANGER_EN } from "./erlanger";
import { GASSER_EN } from "./gasser";
import { PAULI_EN } from "./pauli";
import { VIRTANEN_EN } from "./virtanen";
import { FLEMING_EN } from "./fleming";
import { FLOREY_EN } from "./florey";
import { CHAIN_EN } from "./chain";
import { BRIDGMAN_EN } from "./bridgman";
import { MULLER_EN } from "./muller";
import { SUMNER_EN } from "./sumner";
import { NORTHROP_EN } from "./northrop";
import { STANLEY_EN } from "./stanley";
import { APPLETON_EN } from "./appleton";
import { ROBINSON_EN } from "./robinson";
import { CCORI_EN } from "./ccori";
import { GCORI_EN } from "./gcori";
import { HOUSSAY_EN } from "./houssay";
import { BLACKETT_EN } from "./blackett";
import { TISELIUS_EN } from "./tiselius";
import { PMULLER_EN } from "./pmuller";
import { WHESS_EN } from "./whess";
import { GIAUQUE_EN } from "./giauque";
import { POWELL_EN } from "./powell";
import { DIELS_EN } from "./diels";
import { KENDALL_EN } from "./kendall";
import { COCKCROFT_EN } from "./cockcroft";
import { THEILER_EN } from "./theiler";
import { BLOCH_EN } from "./bloch";
import { PURCELL_EN } from "./purcell";
import { AMARTIN_EN } from "./amartin";
import { WAKSMAN_EN } from "./waksman";
import { ZERNIKE_EN } from "./zernike";
import { STAUDINGER_EN } from "./staudinger";
import { KREBS_EN } from "./krebs";
import { LIPMANN_EN } from "./lipmann";
import { BORN_EN } from "./born";
import { BOTHE_EN } from "./bothe";
import { PAULING_EN } from "./pauling";
import { ENDERS_EN } from "./enders";
import { LAMB_EN } from "./lamb";
import { THEORELL_EN } from "./theorell";
import { VIGNEAUD_EN } from "./vigneaud";
import { COURNAND_EN } from "./cournand";
import { HINSHELWOOD_EN } from "./hinshelwood";
import { SHOCKLEY_EN } from "./shockley";
import { BOVET_EN } from "./bovet";
import { TODD_EN } from "./todd";
import { YANG_EN } from "./yang";
import { BEADLE_EN } from "./beadle";
import { CHERENKOV_EN } from "./cherenkov";
import { SANGER_EN } from "./sanger";
import { HEYROVSKY_EN } from "./heyrovsky";
import { KORNBERG_EN } from "./kornberg";
import { OCHOA_EN } from "./ochoa";
import { BURNET_EN } from "./burnet";
import { GLASER_EN } from "./glaser";
import { BEKESY_EN } from "./bekesy";
import { CALVIN_EN } from "./calvin";
import { HOFSTADTER_EN } from "./hofstadter";
import { MOSSBAUER_EN } from "./mossbauer";
import { DNA_EN } from "./dna";
import { KENDREW_EN } from "./kendrew";
import { LANDAU_EN } from "./landau";
import { PERUTZ_EN } from "./perutz";
import { ECCLES_EN } from "./eccles";
import { GOEPPERTMAYER_EN } from "./goeppertmayer";
import { JENSEN_EN } from "./jensen";
import { NATTA_EN } from "./natta";
import { WIGNER_EN } from "./wigner";
import { ZIEGLER_EN } from "./ziegler";
import { BASOV_EN } from "./basov";
import { DHODGKIN_EN } from "./dhodgkin";
import { KBLOCH_EN } from "./kbloch";
import { LYNEN_EN } from "./lynen";
import { PROKHOROV_EN } from "./prokhorov";
import { TOWNES_EN } from "./townes";
import { FEYNMAN_EN } from "./feynman";
import { JACOB_EN } from "./jacob";
import { LWOFF_EN } from "./lwoff";
import { MONOD_EN } from "./monod";
import { SCHWINGER_EN } from "./schwinger";
import { WOODWARD_EN } from "./woodward";
import { HUGGINS_EN } from "./huggins";
import { KASTLER_EN } from "./kastler";
import { MULLIKEN_EN } from "./mulliken";
import { ROUS_EN } from "./rous";
import { BETHE_EN } from "./bethe";
import { EIGEN_EN } from "./eigen";
import { GRANIT_EN } from "./granit";
import { HARTLINE_EN } from "./hartline";
import { NORRISH_EN } from "./norrish";
import { PORTER_EN } from "./porter";
import { WALD_EN } from "./wald";
import { ALVAREZ_EN } from "./alvarez";
import { HOLLEY_EN } from "./holley";
import { KHORANA_EN } from "./khorana";
import { NIRENBERG_EN } from "./nirenberg";
import { ONSAGER_EN } from "./onsager";
import { BARTON_EN } from "./barton";
import { DELBRUCK_EN } from "./delbruck";
import { GELLMANN_EN } from "./gellmann";
import { HASSEL_EN } from "./hassel";
import { HERSHEY_EN } from "./hershey";
import { LURIA_EN } from "./luria";
import { ALFVEN_EN } from "./alfven";
import { AXELROD_EN } from "./axelrod";
import { KATZ_EN } from "./katz";
import { LELOIR_EN } from "./leloir";
import { NEEL_EN } from "./neel";
import { VONEULER_EN } from "./voneuler";
import { GABOR_EN } from "./gabor";
import { ANFINSEN_EN } from "./anfinsen";
import { EOFISCHER_EN } from "./eofischer";
import { GIAEVER_EN } from "./giaever";
import { JOSEPHSON_EN } from "./josephson";
import { WILKINSON_EN } from "./wilkinson";
import { CLAUDE_EN } from "./claude";
import { DEDUVE_EN } from "./deduve";
import { FLORY_EN } from "./flory";
import { HEWISH_EN } from "./hewish";
import { PALADE_EN } from "./palade";
import { RYLE_EN } from "./ryle";
import { ABOHR_EN } from "./abohr";
import { BALTIMORE_EN } from "./baltimore";
import { CORNFORTH_EN } from "./cornforth";
import { DULBECCO_EN } from "./dulbecco";
import { MOTTELSON_EN } from "./mottelson";
import { PRELOG_EN } from "./prelog";
import { RAINWATER_EN } from "./rainwater";
import { TEMIN_EN } from "./temin";
import { BLUMBERG_EN } from "./blumberg";
import { LIPSCOMB_EN } from "./lipscomb";
import { RICHTER_EN } from "./richter";
import { TING_EN } from "./ting";
import { MOTT_EN } from "./mott";
import { PANDERSON_EN } from "./panderson";
import { PRIGOGINE_EN } from "./prigogine";
import { VANVLECK_EN } from "./vanvleck";
import { YALOW_EN } from "./yalow";
import { ARBER_EN } from "./arber";
import { HSMITH_EN } from "./hsmith";
import { KAPITSA_EN } from "./kapitsa";
import { NATHANS_EN } from "./nathans";
import { PENZIAS_EN } from "./penzias";
import { PMITCHELL_EN } from "./pmitchell";
import { RWILSON_EN } from "./rwilson";
import { CORMACK_EN } from "./cormack";
import { GLASHOW_EN } from "./glashow";
import { SALAM_EN } from "./salam";
import { WEINBERG_EN } from "./weinberg";
import { HCBROWN_EN } from "./hcbrown";
import { HOUNSFIELD_EN } from "./hounsfield";
import { WITTIG_EN } from "./wittig";
import { BERG_EN } from "./berg";
import { GILBERT_EN } from "./gilbert";
import { CRONIN_EN } from "./cronin";
import { FITCH_EN } from "./fitch";
import { SNELL_EN } from "./snell";
import { DAUSSET_EN } from "./dausset";
import { BENACERRAF_EN } from "./benacerraf";
import { BLOEMBERGEN_EN } from "./bloembergen";
import { SCHAWLOW_EN } from "./schawlow";
import { KAISIEGBAHN_EN } from "./kaisiegbahn";
import { SPERRY_EN } from "./sperry";
import { HUBEL_EN } from "./hubel";
import { WIESEL_EN } from "./wiesel";
import { HOFFMANN_EN } from "./hoffmann";
import { KGWILSON_EN } from "./kgwilson";
import { KLUG_EN } from "./klug";
import { BERGSTROM_EN } from "./bergstrom";
import { SAMUELSSON_EN } from "./samuelsson";
import { VANE_EN } from "./vane";
import { CHANDRASEKHAR_EN } from "./chandrasekhar";
import { FOWLER_EN } from "./fowler";
import { TAUBE_EN } from "./taube";
import { MCCLINTOCK_EN } from "./mcclintock";
import { RUBBIA_EN } from "./rubbia";
import { MEER_EN } from "./meer";
import { MERRIFIELD_EN } from "./merrifield";
import { JERNE_EN } from "./jerne";
import { KOHLER_EN } from "./kohler";
import { MILSTEIN_EN } from "./milstein";
import { KLITZING_EN } from "./klitzing";
import { HAUPTMAN_EN } from "./hauptman";
import { KARLE_EN } from "./karle";
import { MBROWN_EN } from "./mbrown";
import { GOLDSTEIN_EN } from "./goldstein";
import { RUSKA_EN } from "./ruska";
import { BINNIG_EN } from "./binnig";
import { ROHRER_EN } from "./rohrer";
import { HERSCHBACH_EN } from "./herschbach";
import { YTLEE_EN } from "./ytlee";
import { POLANYI_EN } from "./polanyi";
import { SCOHEN_EN } from "./scohen";
import { LEVIMONTALCINI_EN } from "./levimontalcini";
import { BEDNORZ_EN } from "./bednorz";
import { KAMULLER_EN } from "./kamuller";
import { PEDERSEN_EN } from "./pedersen";
import { CRAM_EN } from "./cram";
import { LEHN_EN } from "./lehn";
import { LEDERMAN_EN } from "./lederman";
import { MSCHWARTZ_EN } from "./mschwartz";
import { STEINBERGER_EN } from "./steinberger";
import { HMICHEL_EN } from "./hmichel";
import { DEISENHOFER_EN } from "./deisenhofer";
import { HUBER_EN } from "./huber";
import { JBLACK_EN } from "./jblack";
import { ELION_EN } from "./elion";
import { HITCHINGS_EN } from "./hitchings";
import { RAMSEY_EN } from "./ramsey";
import { DEHMELT_EN } from "./dehmelt";
import { WPAUL_EN } from "./wpaul";
import { ALTMAN_EN } from "./altman";
import { CECH_EN } from "./cech";
import { BISHOP_EN } from "./bishop";
import { VARMUS_EN } from "./varmus";
import { HWKENDALL_EN } from "./hwkendall";
import { RETAYLOR_EN } from "./retaylor";
import { COREY_EN } from "./corey";
import { JMURRAY_EN } from "./jmurray";
import { EDTHOMAS_EN } from "./edthomas";
import { DEGENNES_EN } from "./degennes";
import { RERNST_EN } from "./rernst";
import { NEHER_EN } from "./neher";
import { SAKMANN_EN } from "./sakmann";
import { CHARPAK_EN } from "./charpak";
import { MARCUS_EN } from "./marcus";
import { EHFISCHER_EN } from "./ehfischer";
import { EGKREBS_EN } from "./egkrebs";
import { HULSE_EN } from "./hulse";
import { MULLIS_EN } from "./mullis";
import { MSMITH_EN } from "./msmith";
import { RROBERTS_EN } from "./rroberts";
import { PSHARP_EN } from "./psharp";
import { BROCKHOUSE_EN } from "./brockhouse";
import { SHULL_EN } from "./shull";
import { OLAH_EN } from "./olah";
import { AGILMAN_EN } from "./agilman";
import { RODBELL_EN } from "./rodbell";
import { PERL_EN } from "./perl";
import { REINES_EN } from "./reines";
import { CRUTZEN_EN } from "./crutzen";
import { MOLINA_EN } from "./molina";
import { ROWLAND_EN } from "./rowland";
import { EBLEWIS_EN } from "./eblewis";
import { NUSSLEINVOLHARD_EN } from "./nussleinvolhard";
import { WIESCHAUS_EN } from "./wieschaus";
import { DMLEE_EN } from "./dmlee";
import { OSHEROFF_EN } from "./osheroff";
import { RCRICHARDSON_EN } from "./rcrichardson";
import { RCURL_EN } from "./rcurl";
import { KROTO_EN } from "./kroto";
import { SMALLEY_EN } from "./smalley";
import { DOHERTY_EN } from "./doherty";
import { ZINKERNAGEL_EN } from "./zinkernagel";
import { SCHU_EN } from "./schu";
import { COHENTANNOUDJI_EN } from "./cohentannoudji";
import { WDPHILLIPS_EN } from "./wdphillips";
import { PDBOYER_EN } from "./pdboyer";
import { JEWALKER_EN } from "./jewalker";
import { SKOU_EN } from "./skou";
import { PRUSINER_EN } from "./prusiner";
import { RBLAUGHLIN_EN } from "./rblaughlin";
import { STORMER_EN } from "./stormer";
import { DCTSUI_EN } from "./dctsui";
import { WKOHN_EN } from "./wkohn";
import { POPLE_EN } from "./pople";
import { FURCHGOTT_EN } from "./furchgott";
import { IGNARRO_EN } from "./ignarro";
import { MURAD_EN } from "./murad";
import { THOOFT_EN } from "./thooft";
import { VELTMAN_EN } from "./veltman";
import { ZEWAIL_EN } from "./zewail";
import { BLOBEL_EN } from "./blobel";
import { ALFEROV_EN } from "./alferov";
import { KROEMER_EN } from "./kroemer";
import { KILBY_EN } from "./kilby";
import { HEEGER_EN } from "./heeger";
import { MACDIARMID_EN } from "./macdiarmid";
import { ACARLSSON_EN } from "./acarlsson";
import { GREENGARD_EN } from "./greengard";
import { KANDEL_EN } from "./kandel";
import { CORNELL_EN } from "./cornell";
import { KETTERLE_EN } from "./ketterle";
import { WIEMAN_EN } from "./wieman";
import { KNOWLES_EN } from "./knowles";
import { SHARPLESS_EN } from "./sharpless";
import { HARTWELL_EN } from "./hartwell";
import { HUNT_EN } from "./hunt";
import { NURSE_EN } from "./nurse";
import { RDAVIS_EN } from "./rdavis";
import { GIACCONI_EN } from "./giacconi";
import { FENN_EN } from "./fenn";
import { WUTHRICH_EN } from "./wuthrich";
import { BRENNER_EN } from "./brenner";
import { HORVITZ_EN } from "./horvitz";
import { SULSTON_EN } from "./sulston";
import { ABRIKOSOV_EN } from "./abrikosov";
import { GINZBURG_EN } from "./ginzburg";
import { LEGGETT_EN } from "./leggett";
import { AGRE_EN } from "./agre";
import { MACKINNON_EN } from "./mackinnon";
import { LAUTERBUR_EN } from "./lauterbur";
import { MANSFIELD_EN } from "./mansfield";
import { DGROSS_EN } from "./dgross";
import { WILCZEK_EN } from "./wilczek";
import { CIECHANOVER_EN } from "./ciechanover";
import { HERSHKO_EN } from "./hershko";
import { IROSE_EN } from "./irose";
import { AXEL_EN } from "./axel";
import { LBUCK_EN } from "./lbuck";
import { GLAUBER_EN } from "./glauber";
import { JLHALL_EN } from "./jlhall";
import { HANSCH_EN } from "./hansch";
import { CHAUVIN_EN } from "./chauvin";
import { GRUBBS_EN } from "./grubbs";
import { SCHROCK_EN } from "./schrock";
import { BMARSHALL_EN } from "./bmarshall";
import { RWARREN_EN } from "./rwarren";
import { MATHER_EN } from "./mather";
import { SMOOT_EN } from "./smoot";
import { RDKORNBERG_EN } from "./rdkornberg";
import { AFIRE_EN } from "./afire";
import { MELLO_EN } from "./mello";
import { FERT_EN } from "./fert";
import { GRUNBERG_EN } from "./grunberg";
import { ERTL_EN } from "./ertl";
import { CAPECCHI_EN } from "./capecchi";
import { MJEVANS_EN } from "./mjevans";
import { SMITHIES_EN } from "./smithies";
import { CHALFIE_EN } from "./chalfie";
import { RTSIEN_EN } from "./rtsien";
import { BARRESINOUSSI_EN } from "./barresinoussi";
import { MONTAGNIER_EN } from "./montagnier";
import { KAO_EN } from "./kao";
import { WSBOYLE_EN } from "./wsboyle";
import { GESMITH_EN } from "./gesmith";
import { RAMAKRISHNAN_EN } from "./ramakrishnan";
import { STEITZ_EN } from "./steitz";
import { YONATH_EN } from "./yonath";
import { BLACKBURN_EN } from "./blackburn";
import { SZOSTAK_EN } from "./szostak";
import { GEIM_EN } from "./geim";
import { NOVOSELOV_EN } from "./novoselov";
import { HECK_EN } from "./heck";
import { PERLMUTTER_EN } from "./perlmutter";
import { BSCHMIDT_EN } from "./bschmidt";
import { RIESS_EN } from "./riess";
import { SHECHTMAN_EN } from "./shechtman";
import { BEUTLER_EN } from "./beutler";
import { JHOFFMANN_EN } from "./jhoffmann";
import { STEINMAN_EN } from "./steinman";
import { HAROCHE_EN } from "./haroche";
import { WINELAND_EN } from "./wineland";
import { LEFKOWITZ_EN } from "./lefkowitz";
import { KOBILKA_EN } from "./kobilka";
import { GURDON_EN } from "./gurdon";
import { KARPLUS_EN } from "./karplus";
import { MLEVITT_EN } from "./mlevitt";
import { WARSHEL_EN } from "./warshel";
import { ROTHMAN_EN } from "./rothman";
import { SCHEKMAN_EN } from "./schekman";
import { SUDHOF_EN } from "./sudhof";
import { BETZIG_EN } from "./betzig";
import { SWHELL_EN } from "./swhell";
import { MOERNER_EN } from "./moerner";
import { OKEEFE_EN } from "./okeefe";
import { MBMOSER_EN } from "./mbmoser";
import { EIMOSER_EN } from "./eimoser";
import { MCDONALD_EN } from "./mcdonald";
import { LINDAHL_EN } from "./lindahl";
import { MODRICH_EN } from "./modrich";
import { SANCAR_EN } from "./sancar";
import { HALDANE_EN } from "./haldane";
import { KOSTERLITZ_EN } from "./kosterlitz";
import { SAUVAGE_EN } from "./sauvage";
import { STODDART_EN } from "./stoddart";
import { FERINGA_EN } from "./feringa";
import { RWEISS_EN } from "./rweiss";
import { BARISH_EN } from "./barish";
import { THORNE_EN } from "./thorne";
import { DUBOCHET_EN } from "./dubochet";
import { JFRANK_EN } from "./jfrank";
import { RHENDERSON_EN } from "./rhenderson";
import { JCHALL_EN } from "./jchall";
import { ROSBASH_EN } from "./rosbash";
import { MWYOUNG_EN } from "./mwyoung";
import { ASHKIN_EN } from "./ashkin";
import { MOUROU_EN } from "./mourou";
import { STRICKLAND_EN } from "./strickland";
import { FARNOLD_EN } from "./farnold";
import { GPSMITH_EN } from "./gpsmith";
import { GWINTER_EN } from "./gwinter";
import { PEEBLES_EN } from "./peebles";
import { QUELOZ_EN } from "./queloz";
import { KAELIN_EN } from "./kaelin";
import { RATCLIFFE_EN } from "./ratcliffe";
import { SEMENZA_EN } from "./semenza";
import { PENROSE_EN } from "./penrose";
import { GENZEL_EN } from "./genzel";
import { DOUDNA_EN } from "./doudna";
import { HALTER_EN } from "./halter";
import { HOUGHTON_EN } from "./houghton";
import { CMRICE_EN } from "./cmrice";
import { BLIST_EN } from "./blist";
import { DJULIUS_EN } from "./djulius";
import { PATAPOUTIAN_EN } from "./patapoutian";
import { BORDET_EN } from "./bordet";
import { GUILLAUME_EN } from "./guillaume";
import { BARKLA_EN } from "./barkla";
import { PLANCK_EN } from "./planck";
import { BRAGG_EN } from "./bragg";
import { WILLSTATTER_EN } from "./willstatter";
import { LAUE_EN } from "./laue";
import { RICHARDS_EN } from "./richards";
import { RICHET_EN } from "./richet";
import { WERNER_EN } from "./werner";
import { GRIGNARD_EN } from "./grignard";
import { ONNES_EN } from "./onnes";
import { WIEN_EN } from "./wien";
import { CARREL_EN } from "./carrel";
import { OSTWALD_EN } from "./ostwald";
import { WAALS_EN } from "./waals";
import { KOCHER_EN } from "./kocher";
import { MARCONI_EN } from "./marconi";
import { RUTHERFORD_EN } from "./rutherford";
import { LIPPMANN_EN } from "./lippmann";
import { EHRLICH_EN } from "./ehrlich";
import { MICHELSON_EN } from "./michelson";
import { LAVERAN_EN } from "./laveran";
import { BUCHNER_EN } from "./buchner";
import { MOISSAN_EN } from "./moissan";
import { JJTHOMSON_EN } from "./jjthomson";
import { CAJAL_EN } from "./cajal";
import { KOCH_EN } from "./koch";
import { RAYLEIGH_EN } from "./rayleigh";
import { RAMSAY_EN } from "./ramsay";
import { PAVLOV_EN } from "./pavlov";
import { CURIE_EN } from "./curie";
import { BECQUEREL_EN } from "./becquerel";
import { ARRHENIUS_EN } from "./arrhenius";
import { ZEEMAN_EN } from "./zeeman";
import { ROSS_EN } from "./ross";
import { EFISCHER_EN } from "./efischer";
import { VANTHOFF_EN } from "./vanthoff";
import { RONTGEN_EN } from "./rontgen";
import { BEHRING_EN } from "./behring";
import { SOAI_EN } from "./soai";
import { SAKAGUCHI_EN } from "./sakaguchi";
import { KITAGAWA_EN } from "./kitagawa";
import { MANABE_EN } from "./manabe";
import { YOSHINO_EN } from "./yoshino";
import { HONJO_EN } from "./honjo";
import { OHSUMI_EN } from "./ohsumi";
import { OMURA_EN } from "./omura";
import { KAJITA_EN } from "./kajita";
import { NAKAMURA_EN } from "./nakamura";
import { AMANO_EN } from "./amano";
import { AKASAKI_EN } from "./akasaki";
import { YAMANAKA_EN } from "./yamanaka";
import { SUZUKI_EN } from "./suzuki";
import { NEGISHI_EN } from "./negishi";
import { SHIMOMURA_EN } from "./shimomura";
import { NAMBU_EN } from "./nambu";
import { MASKAWA_EN } from "./maskawa";
import { KOBAYASHI_EN } from "./kobayashi";
import { TANAKA_EN } from "./tanaka";
import { KOSHIBA_EN } from "./koshiba";
import { NOYORI_EN } from "./noyori";
import { SHIRAKAWA_EN } from "./shirakawa";
import { TONEGAWA_EN } from "./tonegawa";
import { FUKUI_EN } from "./fukui";
import { ESAKI_EN } from "./esaki";

// 英語版があるノーベル賞のページ。ここにある id だけ /en/learn/nobel/[id] ができ、サイトマップにのる。
// 足すとき：lib/nobel/en/<id>.ts を作り、下の import と表に1行ずつ足す。

export const NOBEL_EN_HOME = "/en/learn/nobel";
export const nobelEnHref = (id: string) => `${NOBEL_EN_HOME}/${id}`;

export const NOBEL_EN: Record<string, NobelEn> = {
  einstein: EINSTEIN_EN,
  yukawa: YUKAWA_EN,
  herzberg: HERZBERG_EN,
  sutherland: SUTHERLAND_EN,
  cooper: COOPER_EN,
  bardeen: BARDEEN_EN,
  schrieffer: SCHRIEFFER_EN,
  tonegawa: TONEGAWA_EN,
  fukui: FUKUI_EN,
  esaki: ESAKI_EN,
  tomonaga: TOMONAGA_EN,
  krogh: KROGH_EN,
  nernst: NERNST_EN,
  soddy: SODDY_EN,
  aston: ASTON_EN,
  bohr: BOHR_EN,
  hill: HILL_EN,
  meyerhof: MEYERHOF_EN,
  siegbahn: SIEGBAHN_EN,
  pregl: PREGL_EN,
  insulin: INSULIN_EN,
  einthoven: EINTHOVEN_EN,
  franck: FRANCK_EN,
  ghertz: GHERTZ_EN,
  zsigmondy: ZSIGMONDY_EN,
  perrin: PERRIN_EN,
  svedberg: SVEDBERG_EN,
  compton: COMPTON_EN,
  ctrwilson: CTRWILSON_EN,
  wieland: WIELAND_EN,
  windaus: WINDAUS_EN,
  richardson: RICHARDSON_EN,
  nicolle: NICOLLE_EN,
  broglie: BROGLIE_EN,
  eijkman: EIJKMAN_EN,
  hopkins: HOPKINS_EN,
  harden: HARDEN_EN,
  raman: RAMAN_EN,
  landsteiner: LANDSTEINER_EN,
  hfischer: HFISCHER_EN,
  warburg: WARBURG_EN,
  bosch: BOSCH_EN,
  bergius: BERGIUS_EN,
  heisenberg: HEISENBERG_EN,
  langmuir: LANGMUIR_EN,
  sherrington: SHERRINGTON_EN,
  adrian: ADRIAN_EN,
  schrodinger: SCHRODINGER_EN,
  dirac: DIRAC_EN,
  morgan: MORGAN_EN,
  urey: UREY_EN,
  whipple: WHIPPLE_EN,
  chadwick: CHADWICK_EN,
  joliotcurie: JOLIOTCURIE_EN,
  spemann: SPEMANN_EN,
  hess: HESS_EN,
  canderson: CANDERSON_EN,
  debye: DEBYE_EN,
  dale: DALE_EN,
  davisson: DAVISSON_EN,
  gpthomson: GPTHOMSON_EN,
  haworth: HAWORTH_EN,
  karrer: KARRER_EN,
  szentgyorgyi: SZENTGYORGYI_EN,
  heymans: HEYMANS_EN,
  kuhn: KUHN_EN,
  lawrence: LAWRENCE_EN,
  butenandt: BUTENANDT_EN,
  ruzicka: RUZICKA_EN,
  domagk: DOMAGK_EN,
  hevesy: HEVESY_EN,
  stern: STERN_EN,
  dam: DAM_EN,
  doisy: DOISY_EN,
  erlanger: ERLANGER_EN,
  gasser: GASSER_EN,
  pauli: PAULI_EN,
  virtanen: VIRTANEN_EN,
  fleming: FLEMING_EN,
  florey: FLOREY_EN,
  chain: CHAIN_EN,
  bridgman: BRIDGMAN_EN,
  muller: MULLER_EN,
  sumner: SUMNER_EN,
  northrop: NORTHROP_EN,
  stanley: STANLEY_EN,
  appleton: APPLETON_EN,
  robinson: ROBINSON_EN,
  ccori: CCORI_EN,
  gcori: GCORI_EN,
  houssay: HOUSSAY_EN,
  blackett: BLACKETT_EN,
  tiselius: TISELIUS_EN,
  pmuller: PMULLER_EN,
  whess: WHESS_EN,
  giauque: GIAUQUE_EN,
  powell: POWELL_EN,
  diels: DIELS_EN,
  kendall: KENDALL_EN,
  cockcroft: COCKCROFT_EN,
  theiler: THEILER_EN,
  bloch: BLOCH_EN,
  purcell: PURCELL_EN,
  amartin: AMARTIN_EN,
  waksman: WAKSMAN_EN,
  zernike: ZERNIKE_EN,
  staudinger: STAUDINGER_EN,
  krebs: KREBS_EN,
  lipmann: LIPMANN_EN,
  born: BORN_EN,
  bothe: BOTHE_EN,
  pauling: PAULING_EN,
  enders: ENDERS_EN,
  lamb: LAMB_EN,
  theorell: THEORELL_EN,
  vigneaud: VIGNEAUD_EN,
  cournand: COURNAND_EN,
  hinshelwood: HINSHELWOOD_EN,
  shockley: SHOCKLEY_EN,
  bovet: BOVET_EN,
  todd: TODD_EN,
  yang: YANG_EN,
  beadle: BEADLE_EN,
  cherenkov: CHERENKOV_EN,
  sanger: SANGER_EN,
  heyrovsky: HEYROVSKY_EN,
  kornberg: KORNBERG_EN,
  ochoa: OCHOA_EN,
  burnet: BURNET_EN,
  glaser: GLASER_EN,
  bekesy: BEKESY_EN,
  calvin: CALVIN_EN,
  hofstadter: HOFSTADTER_EN,
  mossbauer: MOSSBAUER_EN,
  dna: DNA_EN,
  kendrew: KENDREW_EN,
  landau: LANDAU_EN,
  perutz: PERUTZ_EN,
  eccles: ECCLES_EN,
  goeppertmayer: GOEPPERTMAYER_EN,
  jensen: JENSEN_EN,
  natta: NATTA_EN,
  wigner: WIGNER_EN,
  ziegler: ZIEGLER_EN,
  basov: BASOV_EN,
  dhodgkin: DHODGKIN_EN,
  kbloch: KBLOCH_EN,
  lynen: LYNEN_EN,
  prokhorov: PROKHOROV_EN,
  townes: TOWNES_EN,
  feynman: FEYNMAN_EN,
  jacob: JACOB_EN,
  lwoff: LWOFF_EN,
  monod: MONOD_EN,
  schwinger: SCHWINGER_EN,
  woodward: WOODWARD_EN,
  huggins: HUGGINS_EN,
  kastler: KASTLER_EN,
  mulliken: MULLIKEN_EN,
  rous: ROUS_EN,
  bethe: BETHE_EN,
  eigen: EIGEN_EN,
  granit: GRANIT_EN,
  hartline: HARTLINE_EN,
  norrish: NORRISH_EN,
  porter: PORTER_EN,
  wald: WALD_EN,
  alvarez: ALVAREZ_EN,
  holley: HOLLEY_EN,
  khorana: KHORANA_EN,
  nirenberg: NIRENBERG_EN,
  onsager: ONSAGER_EN,
  barton: BARTON_EN,
  delbruck: DELBRUCK_EN,
  gellmann: GELLMANN_EN,
  hassel: HASSEL_EN,
  hershey: HERSHEY_EN,
  luria: LURIA_EN,
  alfven: ALFVEN_EN,
  axelrod: AXELROD_EN,
  katz: KATZ_EN,
  leloir: LELOIR_EN,
  neel: NEEL_EN,
  voneuler: VONEULER_EN,
  gabor: GABOR_EN,
  anfinsen: ANFINSEN_EN,
  eofischer: EOFISCHER_EN,
  giaever: GIAEVER_EN,
  josephson: JOSEPHSON_EN,
  wilkinson: WILKINSON_EN,
  claude: CLAUDE_EN,
  deduve: DEDUVE_EN,
  flory: FLORY_EN,
  hewish: HEWISH_EN,
  palade: PALADE_EN,
  ryle: RYLE_EN,
  abohr: ABOHR_EN,
  baltimore: BALTIMORE_EN,
  cornforth: CORNFORTH_EN,
  dulbecco: DULBECCO_EN,
  mottelson: MOTTELSON_EN,
  prelog: PRELOG_EN,
  rainwater: RAINWATER_EN,
  temin: TEMIN_EN,
  blumberg: BLUMBERG_EN,
  lipscomb: LIPSCOMB_EN,
  richter: RICHTER_EN,
  ting: TING_EN,
  mott: MOTT_EN,
  panderson: PANDERSON_EN,
  prigogine: PRIGOGINE_EN,
  vanvleck: VANVLECK_EN,
  yalow: YALOW_EN,
  arber: ARBER_EN,
  hsmith: HSMITH_EN,
  kapitsa: KAPITSA_EN,
  nathans: NATHANS_EN,
  penzias: PENZIAS_EN,
  pmitchell: PMITCHELL_EN,
  rwilson: RWILSON_EN,
  cormack: CORMACK_EN,
  glashow: GLASHOW_EN,
  salam: SALAM_EN,
  weinberg: WEINBERG_EN,
  hcbrown: HCBROWN_EN,
  hounsfield: HOUNSFIELD_EN,
  wittig: WITTIG_EN,
  berg: BERG_EN,
  gilbert: GILBERT_EN,
  cronin: CRONIN_EN,
  fitch: FITCH_EN,
  snell: SNELL_EN,
  dausset: DAUSSET_EN,
  benacerraf: BENACERRAF_EN,
  bloembergen: BLOEMBERGEN_EN,
  schawlow: SCHAWLOW_EN,
  kaisiegbahn: KAISIEGBAHN_EN,
  sperry: SPERRY_EN,
  hubel: HUBEL_EN,
  wiesel: WIESEL_EN,
  hoffmann: HOFFMANN_EN,
  kgwilson: KGWILSON_EN,
  klug: KLUG_EN,
  bergstrom: BERGSTROM_EN,
  samuelsson: SAMUELSSON_EN,
  vane: VANE_EN,
  chandrasekhar: CHANDRASEKHAR_EN,
  fowler: FOWLER_EN,
  taube: TAUBE_EN,
  mcclintock: MCCLINTOCK_EN,
  rubbia: RUBBIA_EN,
  meer: MEER_EN,
  merrifield: MERRIFIELD_EN,
  jerne: JERNE_EN,
  kohler: KOHLER_EN,
  milstein: MILSTEIN_EN,
  klitzing: KLITZING_EN,
  hauptman: HAUPTMAN_EN,
  karle: KARLE_EN,
  mbrown: MBROWN_EN,
  goldstein: GOLDSTEIN_EN,
  ruska: RUSKA_EN,
  binnig: BINNIG_EN,
  rohrer: ROHRER_EN,
  herschbach: HERSCHBACH_EN,
  ytlee: YTLEE_EN,
  polanyi: POLANYI_EN,
  scohen: SCOHEN_EN,
  levimontalcini: LEVIMONTALCINI_EN,
  bednorz: BEDNORZ_EN,
  kamuller: KAMULLER_EN,
  pedersen: PEDERSEN_EN,
  cram: CRAM_EN,
  lehn: LEHN_EN,
  lederman: LEDERMAN_EN,
  mschwartz: MSCHWARTZ_EN,
  steinberger: STEINBERGER_EN,
  hmichel: HMICHEL_EN,
  deisenhofer: DEISENHOFER_EN,
  huber: HUBER_EN,
  jblack: JBLACK_EN,
  elion: ELION_EN,
  hitchings: HITCHINGS_EN,
  ramsey: RAMSEY_EN,
  dehmelt: DEHMELT_EN,
  wpaul: WPAUL_EN,
  altman: ALTMAN_EN,
  cech: CECH_EN,
  bishop: BISHOP_EN,
  varmus: VARMUS_EN,
  hwkendall: HWKENDALL_EN,
  retaylor: RETAYLOR_EN,
  corey: COREY_EN,
  jmurray: JMURRAY_EN,
  edthomas: EDTHOMAS_EN,
  degennes: DEGENNES_EN,
  rernst: RERNST_EN,
  neher: NEHER_EN,
  sakmann: SAKMANN_EN,
  charpak: CHARPAK_EN,
  marcus: MARCUS_EN,
  ehfischer: EHFISCHER_EN,
  egkrebs: EGKREBS_EN,
  hulse: HULSE_EN,
  mullis: MULLIS_EN,
  msmith: MSMITH_EN,
  rroberts: RROBERTS_EN,
  psharp: PSHARP_EN,
  brockhouse: BROCKHOUSE_EN,
  shull: SHULL_EN,
  olah: OLAH_EN,
  agilman: AGILMAN_EN,
  rodbell: RODBELL_EN,
  perl: PERL_EN,
  reines: REINES_EN,
  crutzen: CRUTZEN_EN,
  molina: MOLINA_EN,
  rowland: ROWLAND_EN,
  eblewis: EBLEWIS_EN,
  nussleinvolhard: NUSSLEINVOLHARD_EN,
  wieschaus: WIESCHAUS_EN,
  dmlee: DMLEE_EN,
  osheroff: OSHEROFF_EN,
  rcrichardson: RCRICHARDSON_EN,
  rcurl: RCURL_EN,
  kroto: KROTO_EN,
  smalley: SMALLEY_EN,
  doherty: DOHERTY_EN,
  zinkernagel: ZINKERNAGEL_EN,
  schu: SCHU_EN,
  cohentannoudji: COHENTANNOUDJI_EN,
  wdphillips: WDPHILLIPS_EN,
  pdboyer: PDBOYER_EN,
  jewalker: JEWALKER_EN,
  skou: SKOU_EN,
  prusiner: PRUSINER_EN,
  rblaughlin: RBLAUGHLIN_EN,
  stormer: STORMER_EN,
  dctsui: DCTSUI_EN,
  wkohn: WKOHN_EN,
  pople: POPLE_EN,
  furchgott: FURCHGOTT_EN,
  ignarro: IGNARRO_EN,
  murad: MURAD_EN,
  thooft: THOOFT_EN,
  veltman: VELTMAN_EN,
  zewail: ZEWAIL_EN,
  blobel: BLOBEL_EN,
  alferov: ALFEROV_EN,
  kroemer: KROEMER_EN,
  kilby: KILBY_EN,
  heeger: HEEGER_EN,
  macdiarmid: MACDIARMID_EN,
  acarlsson: ACARLSSON_EN,
  greengard: GREENGARD_EN,
  kandel: KANDEL_EN,
  cornell: CORNELL_EN,
  ketterle: KETTERLE_EN,
  wieman: WIEMAN_EN,
  knowles: KNOWLES_EN,
  sharpless: SHARPLESS_EN,
  hartwell: HARTWELL_EN,
  hunt: HUNT_EN,
  nurse: NURSE_EN,
  rdavis: RDAVIS_EN,
  giacconi: GIACCONI_EN,
  fenn: FENN_EN,
  wuthrich: WUTHRICH_EN,
  brenner: BRENNER_EN,
  horvitz: HORVITZ_EN,
  sulston: SULSTON_EN,
  abrikosov: ABRIKOSOV_EN,
  ginzburg: GINZBURG_EN,
  leggett: LEGGETT_EN,
  agre: AGRE_EN,
  mackinnon: MACKINNON_EN,
  lauterbur: LAUTERBUR_EN,
  mansfield: MANSFIELD_EN,
  dgross: DGROSS_EN,
  wilczek: WILCZEK_EN,
  ciechanover: CIECHANOVER_EN,
  hershko: HERSHKO_EN,
  irose: IROSE_EN,
  axel: AXEL_EN,
  lbuck: LBUCK_EN,
  glauber: GLAUBER_EN,
  jlhall: JLHALL_EN,
  hansch: HANSCH_EN,
  chauvin: CHAUVIN_EN,
  grubbs: GRUBBS_EN,
  schrock: SCHROCK_EN,
  bmarshall: BMARSHALL_EN,
  rwarren: RWARREN_EN,
  mather: MATHER_EN,
  smoot: SMOOT_EN,
  rdkornberg: RDKORNBERG_EN,
  afire: AFIRE_EN,
  mello: MELLO_EN,
  fert: FERT_EN,
  grunberg: GRUNBERG_EN,
  ertl: ERTL_EN,
  capecchi: CAPECCHI_EN,
  mjevans: MJEVANS_EN,
  smithies: SMITHIES_EN,
  chalfie: CHALFIE_EN,
  rtsien: RTSIEN_EN,
  barresinoussi: BARRESINOUSSI_EN,
  montagnier: MONTAGNIER_EN,
  kao: KAO_EN,
  wsboyle: WSBOYLE_EN,
  gesmith: GESMITH_EN,
  ramakrishnan: RAMAKRISHNAN_EN,
  steitz: STEITZ_EN,
  yonath: YONATH_EN,
  blackburn: BLACKBURN_EN,
  szostak: SZOSTAK_EN,
  geim: GEIM_EN,
  novoselov: NOVOSELOV_EN,
  heck: HECK_EN,
  perlmutter: PERLMUTTER_EN,
  bschmidt: BSCHMIDT_EN,
  riess: RIESS_EN,
  shechtman: SHECHTMAN_EN,
  beutler: BEUTLER_EN,
  jhoffmann: JHOFFMANN_EN,
  steinman: STEINMAN_EN,
  haroche: HAROCHE_EN,
  wineland: WINELAND_EN,
  lefkowitz: LEFKOWITZ_EN,
  kobilka: KOBILKA_EN,
  gurdon: GURDON_EN,
  karplus: KARPLUS_EN,
  mlevitt: MLEVITT_EN,
  warshel: WARSHEL_EN,
  rothman: ROTHMAN_EN,
  schekman: SCHEKMAN_EN,
  sudhof: SUDHOF_EN,
  betzig: BETZIG_EN,
  swhell: SWHELL_EN,
  moerner: MOERNER_EN,
  okeefe: OKEEFE_EN,
  mbmoser: MBMOSER_EN,
  eimoser: EIMOSER_EN,
  mcdonald: MCDONALD_EN,
  lindahl: LINDAHL_EN,
  modrich: MODRICH_EN,
  sancar: SANCAR_EN,
  haldane: HALDANE_EN,
  kosterlitz: KOSTERLITZ_EN,
  sauvage: SAUVAGE_EN,
  stoddart: STODDART_EN,
  feringa: FERINGA_EN,
  rweiss: RWEISS_EN,
  barish: BARISH_EN,
  thorne: THORNE_EN,
  dubochet: DUBOCHET_EN,
  jfrank: JFRANK_EN,
  rhenderson: RHENDERSON_EN,
  jchall: JCHALL_EN,
  rosbash: ROSBASH_EN,
  mwyoung: MWYOUNG_EN,
  ashkin: ASHKIN_EN,
  mourou: MOUROU_EN,
  strickland: STRICKLAND_EN,
  farnold: FARNOLD_EN,
  gpsmith: GPSMITH_EN,
  gwinter: GWINTER_EN,
  peebles: PEEBLES_EN,
  queloz: QUELOZ_EN,
  kaelin: KAELIN_EN,
  ratcliffe: RATCLIFFE_EN,
  semenza: SEMENZA_EN,
  penrose: PENROSE_EN,
  genzel: GENZEL_EN,
  doudna: DOUDNA_EN,
  halter: HALTER_EN,
  houghton: HOUGHTON_EN,
  cmrice: CMRICE_EN,
  blist: BLIST_EN,
  djulius: DJULIUS_EN,
  patapoutian: PATAPOUTIAN_EN,
  bordet: BORDET_EN,
  guillaume: GUILLAUME_EN,
  barkla: BARKLA_EN,
  planck: PLANCK_EN,
  bragg: BRAGG_EN,
  willstatter: WILLSTATTER_EN,
  laue: LAUE_EN,
  richards: RICHARDS_EN,
  richet: RICHET_EN,
  werner: WERNER_EN,
  grignard: GRIGNARD_EN,
  onnes: ONNES_EN,
  wien: WIEN_EN,
  carrel: CARREL_EN,
  ostwald: OSTWALD_EN,
  waals: WAALS_EN,
  kocher: KOCHER_EN,
  marconi: MARCONI_EN,
  rutherford: RUTHERFORD_EN,
  lippmann: LIPPMANN_EN,
  ehrlich: EHRLICH_EN,
  michelson: MICHELSON_EN,
  laveran: LAVERAN_EN,
  buchner: BUCHNER_EN,
  moissan: MOISSAN_EN,
  jjthomson: JJTHOMSON_EN,
  cajal: CAJAL_EN,
  koch: KOCH_EN,
  rayleigh: RAYLEIGH_EN,
  ramsay: RAMSAY_EN,
  pavlov: PAVLOV_EN,
  curie: CURIE_EN,
  becquerel: BECQUEREL_EN,
  arrhenius: ARRHENIUS_EN,
  zeeman: ZEEMAN_EN,
  ross: ROSS_EN,
  efischer: EFISCHER_EN,
  vanthoff: VANTHOFF_EN,
  rontgen: RONTGEN_EN,
  behring: BEHRING_EN,
  soai: SOAI_EN,
  sakaguchi: SAKAGUCHI_EN,
  kitagawa: KITAGAWA_EN,
  manabe: MANABE_EN,
  yoshino: YOSHINO_EN,
  honjo: HONJO_EN,
  ohsumi: OHSUMI_EN,
  omura: OMURA_EN,
  kajita: KAJITA_EN,
  nakamura: NAKAMURA_EN,
  amano: AMANO_EN,
  akasaki: AKASAKI_EN,
  yamanaka: YAMANAKA_EN,
  suzuki: SUZUKI_EN,
  negishi: NEGISHI_EN,
  shimomura: SHIMOMURA_EN,
  nambu: NAMBU_EN,
  maskawa: MASKAWA_EN,
  kobayashi: KOBAYASHI_EN,
  tanaka: TANAKA_EN,
  koshiba: KOSHIBA_EN,
  noyori: NOYORI_EN,
  shirakawa: SHIRAKAWA_EN,
};

export const getNobelEn = (id: string): NobelEn | undefined => NOBEL_EN[id];

export const FIELD_LABEL_EN: Record<NobelField, string> = {
  physics: "Physics",
  chemistry: "Chemistry",
  medicine: "Physiology or Medicine",
};

/** 写真のクレジットや出典のラベルにまじる日本語を、英語のページ用に直す */
export function enLabel(s: string): string {
  return s
    .replace(/撮影者不明/g, "Unknown photographer")
    .replace(/日本学士院/g, "The Japan Academy")
    .replace(
      /文部科学省 大臣官房人事課/g,
      "Ministry of Education, Culture, Sports, Science and Technology (Japan)",
    )
    .replace(/内閣官房内閣広報室/g, "Cabinet Public Affairs Office, Japan")
    .replace(/パブリックドメイン/g, "Public domain")
    .replace(/修復：/g, "restoration: ")
    .replace(/（ベルリン）/g, " (Berlin)")
    .replace(/（ストックホルム）/g, " (Stockholm)")
    .replace(
      /クラーク大学が1899年に公表/g,
      "published by Clark University in 1899",
    )
    .replace(/（アメリカ議会図書館）/g, " (Library of Congress)")
    .replace(/作者不明/g, "Unknown author")
    .replace(/ノーベル財団の資料/g, "Nobel Foundation materials")
    .replace(/ノーベル財団/g, "Nobel Foundation")
    .replace(/既知の著作権の制限なし/g, "No known copyright restrictions")
    .replace(/（(\d{4})年 物理学賞）/g, " (Physics $1)")
    .replace(/（(\d{4})年 化学賞）/g, " (Chemistry $1)")
    .replace(/（(\d{4})年 生理学・医学賞）/g, " (Physiology or Medicine $1)")
    .replace(/（(\d{4})）/g, " ($1)")
    .replace(/（(\d{4})年）/g, " ($1)")
    .replace(/（超伝導の説明）/g, " (on superconductivity)")
    .replace(/「/g, " “")
    .replace(/」/g, "”")
    .replace(/（/g, " (")
    .replace(/）/g, ")")
    .replace(/\s+/g, " ")
    .trim();
}

/** 日本語の文字がのこっているか */
export const hasJa = (s: string) => /[぀-ヿ一-鿿]/.test(s);
