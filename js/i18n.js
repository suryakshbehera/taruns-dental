/* =========================================================
   TARUN'S Dental Clinic — all the site's words, in three modes
     mix : the default — ଓଡ଼ିଆ sentences, English names, labels and
           dental terms (roughly 60% ଓଡ଼ିଆ / 40% English)
     or  : ଓଡ଼ିଆ only
     en  : English only (the English lives in index.html itself)

   page.or  : ଓଡ଼ିଆ for every [data-i18n] element in index.html
   page.mix : the mix. A key left out uses page.or; EN keeps English.
   ui.*     : text that js/main.js builds (tooth chart, booking…)
   ========================================================= */
(function () {
  var SWASH = '<svg class="swash" viewBox="0 0 220 24" preserveAspectRatio="none" aria-hidden="true"><path d="M3 16C46 5 92 4 128 11s70 10 89-4" /></svg>';
  var EN = null;

  var page = {
    or: {
      /* nav */
      "skip": "ମୁଖ୍ୟ ବିଷୟକୁ ଯାଆନ୍ତୁ",
      "brand.sub": "ଦନ୍ତ ଚିକିତ୍ସାଳୟ · ଫାଣ୍ଡିଛକ",
      "nav.map": "ଦାନ୍ତ ମାନଚିତ୍ର",
      "nav.treat": "ଚିକିତ୍ସା",
      "nav.shade": "ରଙ୍ଗ ଷ୍ଟୁଡିଓ",
      "nav.visit": "ପ୍ରଥମ ସାକ୍ଷାତ",
      "nav.find": "ଆମ ଠିକଣା",
      "nav.book": "ସମୟ ବୁକ୍ କରନ୍ତୁ",
      "nav.faq": "ପ୍ରଶ୍ନ",
      "lang.aria": "ଭାଷା ବାଛନ୍ତୁ",

      /* hero */
      "hero.meta1": "ରୋଗୀ ଚାର୍ଟ — ଆପଣ",
      "hero.meta3": "ଫାଣ୍ଡିଛକ · ବାଲେଶ୍ୱର · ଓଡ଼ିଶା",
      "hero.eyebrow": "ଫାଣ୍ଡିଛକରେ ପରିବାର ପାଇଁ ଦନ୍ତ ଚିକିତ୍ସା",
      "hero.l1": "ବାଲେଶ୍ୱରର",
      "hero.l2": "ସବୁଠୁ <em>ଶାନ୍ତ" + SWASH + "</em>",
      "hero.l3": "ଚେୟାର।",
      "hero.lede": "ସମଗ୍ର ପରିବାର ପାଇଁ କୋମଳ, ଧୀରସ୍ଥିର ଦନ୍ତ ଚିକିତ୍ସା — ଶିଶୁର ପ୍ରଥମ ଯାଞ୍ଚଠାରୁ ସମ୍ପୂର୍ଣ୍ଣ ହସ ସଜାଇବା ପର୍ଯ୍ୟନ୍ତ। କିଛି ବି କରିବା ପୂର୍ବରୁ ଆମେ ସବୁକିଛି ବୁଝାଇ କହୁ।",
      "hero.cta2": "ଯେଉଁଠି ଯନ୍ତ୍ରଣା, ସେଠି ଛୁଅଁନ୍ତୁ",
      "hero.p1": "ପ୍ରଥମେ ବୁଝାଇବା, ତା'ପରେ ଚିକିତ୍ସା",
      "hero.p2": "ଜୀବାଣୁମୁକ୍ତ, ସିଲ୍ ହୋଇଥିବା ଯନ୍ତ୍ରପାତି",
      "hero.p3": "ଛୋଟ ପିଲାଠାରୁ ଜେଜେମା-ଜେଜେବାପା ପର୍ଯ୍ୟନ୍ତ",
      "anno.enamel": "ଏନାମେଲ୍",
      "anno.enamel.s": "ଶରୀରର ସବୁଠୁ କଠିନ ଅଂଶ",
      "anno.dentine": "ଡେଣ୍ଟିନ୍",
      "anno.dentine.s": "ଥଣ୍ଡା ଅନୁଭବ କରେ",
      "anno.pulp": "ପଲ୍ପ",
      "anno.pulp.s": "ସ୍ନାୟୁର ଘର",
      "anno.root": "ମୂଳ",
      "anno.root.s": "ହାଡ଼ରେ ଦୃଢ଼ ଭାବେ ବସିଛି",

      /* marquee */
      "mq.1": "ଯାଞ୍ଚ",
      "mq.2": "ରୁଟ୍ କେନାଲ୍",
      "mq.3": "ଇମ୍ପ୍ଲାଣ୍ଟ",
      "mq.4": "କ୍ଲିୟର ଆଲାଇନର୍",
      "mq.5": "ଦାନ୍ତ ଧଳା କରିବା",
      "mq.6": "ଶିଶୁ ଦନ୍ତ ଚିକିତ୍ସା",
      "mq.7": "କ୍ରାଉନ୍ ଓ ବ୍ରିଜ୍",
      "mq.8": "ଅକ୍କଲ ଦାନ୍ତ",
      "mq.9": "ସ୍କେଲିଂ",
      "mq.10": "ଡେଞ୍ଚର",
      "mq.11": "ସ୍ମାଇଲ୍ ଡିଜାଇନ୍",

      /* smile map */
      "map.kicker": "ଦାନ୍ତ ମାନଚିତ୍ର",
      "map.h2": "ଯେଉଁଠି <em>ଯନ୍ତ୍ରଣା,</em> ସେଠି ଛୁଅଁନ୍ତୁ।",
      "map.lede": "ଚାର୍ଟରୁ ଗୋଟିଏ ଦାନ୍ତ ବାଛନ୍ତୁ, କ'ଣ ଅନୁଭବ କରୁଛନ୍ତି କୁହନ୍ତୁ — ଏହାର ସାଧାରଣ ଅର୍ଥ କ'ଣ ଏବଂ ଚିକିତ୍ସା କିପରି ହେବ, ଆମେ ଦେଖାଇବୁ।",
      "map.segAria": "ଦାନ୍ତ ମାନଚିତ୍ରର ମୋଡ୍",
      "map.explore": "ଦେଖନ୍ତୁ",
      "map.brush": "2 ମିନିଟ୍ ବ୍ରଶ୍ ଟାଇମର୍",
      "map.hint": "32ଟି ଦାନ୍ତ · FDI ଚାର୍ଟ",
      "map.archAria": "ସମସ୍ତ 32ଟି ଦାନ୍ତର ଇଣ୍ଟରାକ୍ଟିଭ୍ ଚାର୍ଟ",
      "map.right": "ଆପଣଙ୍କ ଡାହାଣ",
      "map.left": "ଆପଣଙ୍କ ବାମ",
      "map.upper": "ଉପର ଦାନ୍ତ",
      "map.lower": "ତଳ ଦାନ୍ତ",
      "map.feeling": "କ'ଣ ଅନୁଭବ କରୁଛନ୍ତି?",
      "map.often": "ସାଧାରଣତଃ",
      "map.next": "ପରବର୍ତ୍ତୀ ପଦକ୍ଷେପ",
      "map.disclaimer": "ଏହା କେବଳ ଏକ ସହାୟକ ଗାଇଡ୍, ରୋଗ ନିର୍ଣ୍ଣୟ ନୁହେଁ — ନିଶ୍ଚିତ ଜାଣିବାକୁ ଯାଞ୍ଚ ଦରକାର।",
      "brush.label": "ଜଳୁଥିବା ଦାନ୍ତ ସହ ବ୍ରଶ୍ କରନ୍ତୁ",
      "brush.reset": "ପୁଣି ଆରମ୍ଭ",
      "q.1": "ଉପର ଡାହାଣ",
      "q.2": "ଉପର ବାମ",
      "q.3": "ତଳ ବାମ",
      "q.4": "ତଳ ଡାହାଣ",

      /* treatments */
      "treat.kicker": "ଚିକିତ୍ସା",
      "treat.h2": "ଆପଣଙ୍କ ହସ ପାଇଁ ଯାହା ଦରକାର, <em>ସବୁ ଗୋଟିଏ ଛାତ ତଳେ।</em>",
      "treat.lede": "ବାରଟି ଚିକିତ୍ସା, ଗୋଟିଏ ପରିଚିତ ଚେୟାର। ଯେକୌଣସିଟି ଖୋଲି ଦେଖନ୍ତୁ ଏଥିରେ କ'ଣ ହୁଏ ଓ ସାଧାରଣତଃ କେତେ ଥର ଆସିବାକୁ ପଡ଼େ।",
      "treat.filterAria": "ଚିକିତ୍ସା ଛାଣନ୍ତୁ",
      "f.all": "ସବୁ <sup>12</sup>",
      "f.everyday": "ନିତିଦିନିଆ ଯତ୍ନ",
      "f.repair": "ମରାମତି",
      "f.replace": "ବଦଳ ଓ ଉପାଡ଼ିବା",
      "f.align": "ସିଧା ଓ ଉଜ୍ଜ୍ୱଳ",
      "tag.everyday": "ନିତିଦିନିଆ",
      "tag.repair": "ମରାମତି",
      "tag.replace": "ବଦଳ",
      "tag.remove": "ଉପାଡ଼ିବା",
      "tag.align": "ସିଧା",
      "tag.brighten": "ଉଜ୍ଜ୍ୱଳ",
      "dt.visits": "କେତେ ଥର",
      "dt.chair": "ଚେୟାରରେ ସମୟ",
      "dt.good": "କାହା ପାଇଁ",
      "dt.time": "ସମୟସୀମା",
      "dt.reviews": "ଯାଞ୍ଚ",

      "t1.n": "ଯାଞ୍ଚ ଓ ଡିଜିଟାଲ୍ ଏକ୍ସ-ରେ",
      "t1.d": "ଦାନ୍ତ, ମାଢ଼ି, କାମୁଡ଼ା ଓ ପୁରୁଣା ଫିଲିଂର ପୂର୍ଣ୍ଣ ଯାଞ୍ଚ — ଏକ୍ସ-ରେ କେବଳ ଦରକାର ହେଲେ। ଆମେ ଯାହା ଦେଖୁ, ଆପଣ ତାହାର ଫଟୋ ଦେଖିବେ।",
      "t1.v2": "20–30 ମିନିଟ୍",
      "t1.g": "ସମସ୍ତଙ୍କ ପାଇଁ, ପ୍ରତି 6 ମାସରେ",
      "t2.n": "ସ୍କେଲିଂ ଓ ପଲିସିଂ",
      "t2.d": "ବ୍ରଶ୍‌ରେ ଯାଉନଥିବା କଠିନ ଟାର୍ଟାର ହଟାଏ, ମାଢ଼ିରୁ ରକ୍ତ ବାହାରିବା କମାଏ ଏବଂ ଦାନ୍ତକୁ କାଚ ପରି ମସୃଣ କରେ।",
      "t2.v2": "30–45 ମିନିଟ୍",
      "t2.g": "ମାଢ଼ିରୁ ରକ୍ତ, ମୁହଁରୁ ଦୁର୍ଗନ୍ଧ, ଦାଗ",
      "t3.n": "ଶିଶୁ ଦନ୍ତ ଚିକିତ୍ସା",
      "t3.d": "ଖୁସିର ପ୍ରଥମ ଭେଟ, ଫ୍ଲୋରାଇଡ୍, ପିଟ୍-ଫିସର ସିଲାଣ୍ଟ ଓ କ୍ଷୀର ଦାନ୍ତ ପାଇଁ କୋମଳ ଫିଲିଂ — ଛୋଟମାନେ ଯେମିତି ସହଜ ଅନୁଭବ କରିବେ।",
      "t3.v2": "15–30 ମିନିଟ୍",
      "t3.g": "ପ୍ରଥମ ଦାନ୍ତ ବାହାରିବା ପରଠାରୁ",
      "t4.n": "ଦାନ୍ତ ରଙ୍ଗର ଫିଲିଂ",
      "t4.d": "ଆପଣଙ୍କ ଦାନ୍ତର ରଙ୍ଗ ସହ ମେଳ ଖାଉଥିବା କମ୍ପୋଜିଟ୍ ଫିଲିଂ — ମରାମତି ହସରେ ମିଶିଯାଏ।",
      "t4.v2": "30–45 ମିନିଟ୍",
      "t4.g": "କ୍ଷୟ, ଘଷି ହୋଇଥିବା ଧାର, ଛୋଟ ଭଙ୍ଗା",
      "t5.n": "ରୁଟ୍ କେନାଲ୍ ଚିକିତ୍ସା",
      "t5.d": "ସଂକ୍ରମିତ ଦାନ୍ତକୁ ଉପାଡ଼ିବା ବଦଳରେ ବଞ୍ଚାଏ। ଆଧୁନିକ ଅବଶ କରିବା ଔଷଧ ଓ ରୋଟାରି ଯନ୍ତ୍ର ଯୋଗୁଁ ଏହା ଲୋକେ ଭାବୁଥିବାଠାରୁ ବହୁତ କୋମଳ।",
      "t5.v2": "45–90 ମିନିଟ୍",
      "t5.g": "ଲଗାତାର ଯନ୍ତ୍ରଣା, ପୂଜ, ଗଭୀର କ୍ଷୟ",
      "t6.n": "କ୍ରାଉନ୍ ଓ ବ୍ରିଜ୍",
      "t6.d": "ଜିରକୋନିଆ, ସେରାମିକ୍ ବା ମେଟାଲ୍-ସେରାମିକ୍ କ୍ୟାପ୍ ଯାହା ଦୁର୍ବଳ ଦାନ୍ତକୁ ସୁରକ୍ଷା ଦିଏ — କିମ୍ବା ହଜିଥିବା ଦାନ୍ତର ଫାଙ୍କ ଭରେ।",
      "t6.v2": "ପ୍ରାୟ ଏକ ସପ୍ତାହ ବ୍ୟବଧାନରେ",
      "t6.g": "ରୁଟ୍ କେନାଲ୍ ପରେ, ଫାଟିଥିବା ଦାନ୍ତ",
      "t7.n": "ଡେଣ୍ଟାଲ୍ ଇମ୍ପ୍ଲାଣ୍ଟ",
      "t7.d": "ହାଡ଼ ସହ ମିଶିଯାଉଥିବା ଟାଇଟାନିୟମ୍ ମୂଳ, ଉପରେ ପ୍ରାକୃତିକ ଦେଖାଯାଉଥିବା କ୍ରାଉନ୍। ନୂଆ ଦାନ୍ତ ଗଜାଇବାର ସବୁଠୁ ନିକଟତମ ଉପାୟ।",
      "t7.v2": "3–6 ମାସ",
      "t7.g": "ଗୋଟିଏ ବା ଅଧିକ ହଜିଥିବା ଦାନ୍ତ",
      "t8.n": "ଡେଞ୍ଚର (କୃତ୍ରିମ ଦାନ୍ତ)",
      "t8.d": "ଆରାମଦାୟକ ପୂର୍ଣ୍ଣ ବା ଆଂଶିକ ଡେଞ୍ଚର, ନମନୀୟ ବିକଳ୍ପ ସହ — ଠିକ୍ ଫିଟ୍ ହେବା ଓ ଆପଣଙ୍କ ପରି ଦେଖାଯିବା ପାଇଁ ତିଆରି।",
      "t8.v2": "2–4 ସପ୍ତାହ",
      "t8.g": "ଅନେକ ହଜିଥିବା ଦାନ୍ତ",
      "t9.n": "ଦାନ୍ତ ଉପାଡ଼ିବା ଓ ଅକ୍କଲ ଦାନ୍ତ",
      "t9.d": "ଯେତେବେଳେ ଦାନ୍ତ ବଞ୍ଚାଇ ହେବ ନାହିଁ, କୋମଳ ଭାବେ ଉପାଡ଼ିବା — ଅଟକି ରହିଥିବା ଅକ୍କଲ ଦାନ୍ତ ସମେତ — ଲିଖିତ ଯତ୍ନ ନିର୍ଦ୍ଦେଶ ସହ।",
      "t9.v2": "20–60 ମିନିଟ୍",
      "t9.g": "ଅଟକି ରହିଥିବା ବା ଭାଙ୍ଗିଯାଇଥିବା ଦାନ୍ତ",
      "t10.n": "ବ୍ରେସେସ୍ ଓ କ୍ଲିୟର ଆଲାଇନର୍",
      "t10.d": "ଗଦାଗଦି ଦାନ୍ତ ସିଧା କରିବା, ଫାଙ୍କ ବନ୍ଦ କରିବା ଓ କାମୁଡ଼ା ଠିକ୍ କରିବା ପାଇଁ ମେଟାଲ୍, ସେରାମିକ୍ ବା ପ୍ରାୟ ଅଦୃଶ୍ୟ ଆଲାଇନର୍ — କିଶୋର ଓ ବୟସ୍କଙ୍କ ପାଇଁ।",
      "t10.v1": "ପ୍ରତି 4–6 ସପ୍ତାହରେ",
      "t10.v2": "6–24 ମାସ",
      "t10.g": "ଗଦାଗଦି, ଫାଙ୍କ, ଆଗକୁ ବାହାରିଥିବା ଦାନ୍ତ",
      "t11.n": "ଦାନ୍ତ ଧଳା କରିବା",
      "t11.d": "କ୍ଲିନିକରେ ପେସାଦାର ହ୍ୱାଇଟନିଂ — ବର୍ଷ ବର୍ଷର ଚା, କଫି, ତମାଖୁ ଓ ପାନ ଦାଗକୁ ସୁରକ୍ଷିତ ଭାବେ ହଟାଏ। ତଳେ ରଙ୍ଗ ଷ୍ଟୁଡିଓରେ ଚେଷ୍ଟା କରି ଦେଖନ୍ତୁ।",
      "t11.v2": "ପ୍ରାୟ 60 ମିନିଟ୍",
      "t11.g": "ଦାଗ, ଫିକା ବା ହଳଦିଆ ଦାନ୍ତ",
      "t12.n": "ସ୍ମାଇଲ୍ ଡିଜାଇନ୍ ଓ ଭିନିୟର୍",
      "t12.d": "ପତଳା ପୋର୍ସିଲେନ୍ ବା କମ୍ପୋଜିଟ୍ ଭିନିୟର୍ ଦ୍ୱାରା ଆକାର ସୁଧାରିବା, ଫାଙ୍କ ବନ୍ଦ କରିବା ଓ ରଙ୍ଗ ସମାନ କରିବା — ଏକାଠି ଯୋଜନା, ଆଗରୁ ପୂର୍ବାବଲୋକନ।",
      "t12.v2": "1–3 ସପ୍ତାହ",
      "t12.g": "ଭଙ୍ଗା, ଅସମାନ ବା ଫାଙ୍କ ଥିବା ସାମ୍ନା ଦାନ୍ତ",

      /* shade studio */
      "shade.kicker": "ରଙ୍ଗ ଷ୍ଟୁଡିଓ",
      "shade.h2": "ନିଜ ଦାନ୍ତର ରଙ୍ଗ ଖୋଜନ୍ତୁ।<br /><em>ତା'ପରେ ଆହୁରି ଉଜ୍ଜ୍ୱଳ।</em>",
      "shade.intro": "ଡାକ୍ତରମାନେ 16ଟି ଟ୍ୟାବ୍ ଥିବା ଶେଡ୍ ଗାଇଡ୍‌ରେ ଦାନ୍ତର ରଙ୍ଗ ମିଳାନ୍ତି। ଆଜି ଆପଣଙ୍କ ଦାନ୍ତ ସହ ସବୁଠୁ ମିଳୁଥିବା ଟ୍ୟାବ୍ ଛୁଅଁନ୍ତୁ, ତା'ପରେ ହସ ଉପରେ ଟାଣି ପେସାଦାର ହ୍ୱାଇଟନିଂର ଫଳ ଦେଖନ୍ତୁ।",
      "shade.fanAria": "ଦାନ୍ତ ରଙ୍ଗ ଗାଇଡ୍",
      "shade.today": "ଆଜି",
      "shade.after": "ହ୍ୱାଇଟନିଂ ପରେ*",
      "shade.shift": "ପରିବର୍ତ୍ତନ",
      "shade.fine": "*କେବଳ ଏକ ଉଦାହରଣ। ପ୍ରକୃତ ଫଳ ଆପଣଙ୍କ ଦାନ୍ତ, ଏନାମେଲ୍ ଓ ଅଭ୍ୟାସ ଉପରେ ନିର୍ଭର କରେ।",
      "shade.tagToday": "ଆଜି",
      "shade.tagAfter": "ପରେ",
      "shade.rangeAria": "ଆଜି ଓ ହ୍ୱାଇଟନିଂ ପରେ ତୁଳନା କରିବାକୁ ଟାଣନ୍ତୁ",

      /* visit */
      "visit.kicker": "ଆପଣଙ୍କ ପ୍ରଥମ ସାକ୍ଷାତ",
      "visit.h2": "ଚାରୋଟି ପଦକ୍ଷେପ। <em>ସବୁ ସ୍ପଷ୍ଟ।</em>",
      "visit.lede": "ପ୍ରଥମ ମେସେଜ୍‌ଠାରୁ ପରବର୍ତ୍ତୀ ଫୋନ୍ କଲ୍ ପର୍ଯ୍ୟନ୍ତ, ଠିକ୍ କ'ଣ ହୁଏ ଏଠି ଦେଖନ୍ତୁ — ଡରିବାର କିଛି ନାହିଁ।",
      "s1.w": "ଦିନ 0 · 2 ମିନିଟ୍",
      "s1.h": "ନମସ୍କାର କୁହନ୍ତୁ",
      "s1.p": "ହ୍ୱାଟସଆପ୍‌ରେ ମେସେଜ୍ କରନ୍ତୁ ବା ଫୋନ୍ କରନ୍ତୁ। କ'ଣ ଅସୁବିଧା କୁହନ୍ତୁ, ଆମେ ଆପଣଙ୍କ ସୁବିଧା ଅନୁସାରେ ସମୟ ଖୋଜିବୁ।",
      "s2.w": "ପ୍ରଥମ ଭେଟ · 30 ମିନିଟ୍",
      "s2.h": "ଧୀରସ୍ଥିର ଯାଞ୍ଚ",
      "s2.p": "ଆମେ ଦେଖୁ, ଫଟୋ ନେଉ ଓ ବୁଝାଉ। ଆମେ ଯାହା ଦେଖୁ ଆପଣ ସ୍କ୍ରିନ୍‌ରେ ଦେଖନ୍ତି — କଠିନ ଶବ୍ଦ ନାହିଁ, ତରବର ନାହିଁ।",
      "s3.w": "ସେହି ଭେଟରେ",
      "s3.h": "ସରଳ ଭାଷାରେ ଯୋଜନା",
      "s3.p": "ଆପଣଙ୍କ ବିକଳ୍ପ, ସମୟ ଓ ଖର୍ଚ୍ଚ — କିଛି ଆରମ୍ଭ ହେବା ପୂର୍ବରୁ ଲିଖିତ ଭାବେ। କୌଣସି ଚାପ ନାହିଁ।",
      "s4.w": "ପରେ",
      "s4.h": "ଚିକିତ୍ସା, ତା'ପରେ ଯତ୍ନ",
      "s4.p": "କୋମଳ ଚିକିତ୍ସା, ଘରକୁ ନେବା ପାଇଁ ସ୍ପଷ୍ଟ ନିର୍ଦ୍ଦେଶ, ଏବଂ ଆପଣ ଠିକ୍ ଅଛନ୍ତି କି ନାହିଁ ଜାଣିବାକୁ ଫୋନ୍ କଲ୍।",

      /* clinic */
      "doc.label": "ଆପଣଙ୍କ ଦନ୍ତ ଚିକିତ୍ସକ",
      "doc.name": "ଡାକ୍ତର ତରୁଣ",
      "doc.role": "ପ୍ରତିଷ୍ଠାତା ଓ ମୁଖ୍ୟ ଦନ୍ତ ଚିକିତ୍ସକ, ତରୁଣଙ୍କ ଦନ୍ତ ଚିକିତ୍ସାଳୟ, ଫାଣ୍ଡିଛକ",
      "doc.alt": "TARUN'S Dental Clinic",
      "clinic.kicker": "ଚିକିତ୍ସାଳୟ",
      "clinic.h2": "ପଡ଼ୋଶୀ ଚିକିତ୍ସାଳୟ, <em>ଯତ୍ନରେ ବଡ଼।</em>",
      "clinic.lede": "ଗୋଟିଏ ମିନିଟ୍ ତରବର କରିବା ଅପେକ୍ଷା ଦଶ ମିନିଟ୍ ଅଧିକ ବୁଝାଇବାକୁ ଆମେ ପସନ୍ଦ କରୁ। ବାକି ସବୁ ସେଥିରୁ ଆସେ।",
      "pr1.h": "ପ୍ରଥମେ ବୁଝାଇବା",
      "pr1.p": "ଆମେ କ'ଣ କରୁଛୁ ଓ କାହିଁକି — କରିବା ପୂର୍ବରୁ ଆପଣ ସବୁବେଳେ ଜାଣିବେ।",
      "pr2.h": "ପ୍ରତିଥର ଜୀବାଣୁମୁକ୍ତ",
      "pr2.p": "ପ୍ରତ୍ୟେକ ରୋଗୀଙ୍କ ପାଇଁ ଅଟୋକ୍ଲେଭ୍ ହୋଇଥିବା, ସିଲ୍ ଯନ୍ତ୍ରପାତି ଓ ନୂଆ ଡିସପୋଜେବଲ୍।",
      "pr3.h": "ଯନ୍ତ୍ରଣା ପ୍ରତି ସଚେତନ",
      "pr3.p": "ଇଞ୍ଜେକସନ୍ ପୂର୍ବରୁ ଅବଶ କରିବା ଜେଲ୍, ଏବଂ ହାତ ଉଠାଇଲେ ଯେକୌଣସି ସମୟରେ ବିରତି।",
      "pr4.h": "ନ୍ୟାୟସଙ୍ଗତ ଓ ସ୍ପଷ୍ଟ",
      "pr4.p": "ଚିକିତ୍ସା ଆରମ୍ଭ ପୂର୍ବରୁ ଲିଖିତ ଆନୁମାନିକ ଖର୍ଚ୍ଚ। ପରେ ଅଜଣା ଅତିରିକ୍ତ ଖର୍ଚ୍ଚ ନାହିଁ।",

      /* booking */
      "book.kicker": "ସମୟ ବୁକ୍ କରନ୍ତୁ",
      "book.h2": "ଦିନ ବାଛନ୍ତୁ। <em>ବାକି ଆମେ କରିବୁ।</em>",
      "book.lede": "ଆପଣଙ୍କ ଅନୁରୋଧ ସିଧା ଚିକିତ୍ସାଳୟର ହ୍ୱାଟସଆପ୍‌କୁ ଯିବ। ଠିକ୍ ସମୟ ନିଶ୍ଚିତ କରିବାକୁ ଆମେ ଆପଣଙ୍କୁ ମେସେଜ୍ କରିବୁ।",
      "f.name": "ଆପଣଙ୍କ ନାମ",
      "f.namePh": "ଯେପରି ପ୍ରିୟା ଦାସ",
      "f.phone": "ମୋବାଇଲ୍ ନମ୍ବର",
      "f.phonePh": "10 ଅଙ୍କର ମୋବାଇଲ୍ ନମ୍ବର",
      "f.about": "କେଉଁ ବିଷୟରେ?",
      "f.day": "ଦିନ ବାଛନ୍ତୁ",
      "f.time": "ସମୟ",
      "f.morning": "ସକାଳ",
      "f.evening": "ସନ୍ଧ୍ୟା",
      "f.note": "ଆଉ କିଛି ଜଣାଇବାକୁ ଚାହାଁନ୍ତି? <i>(ଇଚ୍ଛାଧୀନ)</i>",
      "f.notePh": "ଆଲର୍ଜି, ଔଷଧ, ଇଞ୍ଜେକସନ୍‌କୁ ଡର…",
      "f.submit": "ହ୍ୱାଟସଆପ୍‌ରେ ଅନୁରୋଧ ପଠାନ୍ତୁ",
      "f.call": "ଫୋନ୍ କରିବାକୁ ଚାହାଁନ୍ତି?",
      "pill.from": "ଦାନ୍ତ ମାନଚିତ୍ରରୁ",
      "pill.clearAria": "ଦାନ୍ତ ହଟାନ୍ତୁ",
      "pass.aria": "ଆପଣଙ୍କ ଅନୁରୋଧର ପୂର୍ବାବଲୋକନ",
      "pass.kind": "ଭେଟ ପାସ୍",
      "pass.patient": "ରୋଗୀ",
      "pass.concern": "ସମସ୍ୟା",
      "pass.tooth": "ଦାନ୍ତ",
      "pass.date": "ତାରିଖ",
      "pass.slot": "ସମୟ",
      "pass.stamp": "ଅନୁରୋଧ ହେଲା<small>ହ୍ୱାଟସଆପ୍‌ରେ ନିଶ୍ଚିତ କରିବୁ</small>",
      "pass.note": "ଲାଇଭ୍ ପୂର୍ବାବଲୋକନ · ଲେଖିଲେ ବଦଳେ",

      /* find us */
      "find.kicker": "ଆମ ଠିକଣା",
      "find.h2": "ଏହିଠାରେ, <em>ଫାଣ୍ଡିଛକରେ।</em>",
      "find.address": "ତରୁଣଙ୍କ ଦନ୍ତ ଚିକିତ୍ସାଳୟ<br />ଫାଣ୍ଡିଛକ, ବାଲେଶ୍ୱର<br />ଓଡ଼ିଶା, ଭାରତ",
      "find.dir": "ରାସ୍ତା ଦେଖନ୍ତୁ",
      "find.call": "ଚିକିତ୍ସାଳୟକୁ ଫୋନ୍ କରନ୍ତୁ",
      "find.hours": "ଖୋଲା ରହିବା ସମୟ",
      "find.hoursAria": "ଖୋଲା ରହିବା ସମୟ (ଭାରତୀୟ ସମୟ)",
      "find.mapTitle": "ଫାଣ୍ଡିଛକ, ବାଲେଶ୍ୱରର ମାନଚିତ୍ର",
      "find.badge": "ତରୁଣଙ୍କ ଦନ୍ତ ଚିକିତ୍ସାଳୟ",
      "find.badgeSub": "ଫାଣ୍ଡିଛକ · ବାଲେଶ୍ୱର",

      /* faq */
      "faq.kicker": "ପ୍ରଶ୍ନ",
      "faq.h2": "<em>ଅପେକ୍ଷା କକ୍ଷରେ</em> ପଚରାଯାଉଥିବା ପ୍ରଶ୍ନ।",
      "faq.q1": "ରୁଟ୍ କେନାଲ୍‌ରେ ଯନ୍ତ୍ରଣା ହୁଏ କି?",
      "faq.a1": "ଲୋକେ ଯେତେ ଭାବନ୍ତି, ତାଠାରୁ ବହୁତ କମ୍। ଆଧୁନିକ ଲୋକାଲ୍ ଆନେସ୍ଥେସିଆ ସହ ଅଧିକାଂଶ ଲୋକ ଯନ୍ତ୍ରଣା ନୁହେଁ, କେବଳ ଟିକେ ଚାପ ଅନୁଭବ କରନ୍ତି — ଏବଂ ଚିକିତ୍ସା ସାଧାରଣତଃ ସେହି ଯନ୍ତ୍ରଣାକୁ ଶେଷ କରେ ଯାହା ପାଇଁ ସେମାନେ ଆସିଥିଲେ। ଯେକୌଣସି ସମୟରେ ବିରତି ପାଇଁ ହାତ ଉଠାନ୍ତୁ।",
      "faq.q2": "କେତେ ଦିନରେ ଥରେ ଯାଞ୍ଚ ଓ ସଫା କରାଇବା ଉଚିତ?",
      "faq.a2": "ଅଧିକାଂଶ ଲୋକଙ୍କ ପାଇଁ ପ୍ରତି ଛଅ ମାସରେ ଥରେ। ମାଢ଼ି ସମସ୍ୟା, ମଧୁମେହ ବା ବ୍ରେସେସ୍ ଥିଲେ ଆହୁରି ଘନ ଘନ ଆସିବାକୁ କହିପାରୁ — ଆପଣଙ୍କ ପାଇଁ କ'ଣ ଠିକ୍, ଆମେ କହିବୁ।",
      "faq.q3": "ମୋ ପିଲାକୁ ପ୍ରଥମେ କେବେ ଦନ୍ତ ଚିକିତ୍ସକଙ୍କ ପାଖକୁ ନେବି?",
      "faq.a3": "ପ୍ରଥମ ଜନ୍ମଦିନ ସୁଦ୍ଧା, କିମ୍ବା ପ୍ରଥମ ଦାନ୍ତ ବାହାରିବାର ଛଅ ମାସ ଭିତରେ। ପ୍ରଥମ ଭେଟ ଛୋଟ ଓ ଖେଳ ଭଳି ହୁଏ, ଯାହା ପିଲାମାନଙ୍କୁ ଡାକ୍ତରଙ୍କୁ ନ ଡରି ବଡ଼ ହେବାରେ ସାହାଯ୍ୟ କରେ।",
      "faq.q4": "ଦାନ୍ତର ଜରୁରୀ ଅବସ୍ଥାରେ କ'ଣ କରିବି?",
      "faq.a4": "ତୁରନ୍ତ ଆମକୁ ଫୋନ୍ କରନ୍ତୁ। ଦାନ୍ତ ଖସି ପଡ଼ିଲେ, ତାକୁ କ୍ଷୀରରେ ଓଦା ରଖନ୍ତୁ ଏବଂ ଯଥାଶୀଘ୍ର ଆସନ୍ତୁ। ମୁହଁ ବହୁତ ଫୁଲିଲେ ବା ରକ୍ତ ବନ୍ଦ ନ ହେଲେ, ଅପେକ୍ଷା କରନ୍ତୁ ନାହିଁ।",
      "faq.q5": "ଚିକିତ୍ସା ଆରମ୍ଭ ପୂର୍ବରୁ ଖର୍ଚ୍ଚ ଜାଣିପାରିବି କି?",
      "faq.a5": "ହଁ। ଯାଞ୍ଚ ପରେ ଆମେ ଆପଣଙ୍କୁ ସବୁ ବିକଳ୍ପ ବୁଝାଇବୁ ଏବଂ ଲିଖିତ ଆନୁମାନିକ ଖର୍ଚ୍ଚ ଦେବୁ। ଯୋଜନାରେ ଆପଣ ସନ୍ତୁଷ୍ଟ ନ ହେବା ପର୍ଯ୍ୟନ୍ତ କିଛି ଆରମ୍ଭ ହେବ ନାହିଁ।",
      "faq.q6": "ଦାନ୍ତ ଧଳା କରିବା ସୁରକ୍ଷିତ କି?",
      "faq.a6": "ଦନ୍ତ ଚିକିତ୍ସକଙ୍କ ତତ୍ତ୍ୱାବଧାନରେ ପେସାଦାର ହ୍ୱାଇଟନିଂ ଅଧିକାଂଶ ଲୋକଙ୍କ ପାଇଁ ସୁରକ୍ଷିତ। କିଛି ଦିନ ପାଇଁ ଟିକେ ଶିରଶିରା ହେବା ସାଧାରଣ, ଯାହା ନିଜେ ଠିକ୍ ହୋଇଯାଏ। ଆମେ ପ୍ରଥମେ ଆପଣଙ୍କ ଦାନ୍ତ ଓ ମାଢ଼ି ଯାଞ୍ଚ କରିବୁ।",

      /* footer */
      "foot.alt": "TARUN'S Dental Clinic · Baleswar",
      "foot.h2": "ଆପଣଙ୍କ ହସର ପରବର୍ତ୍ତୀ ଅଧ୍ୟାୟ <em>ମାତ୍ର ଗୋଟିଏ ଟ୍ୟାପ୍ ଦୂରରେ।</em>",
      "foot.visit": "ଠିକଣା",
      "foot.addr": "ତରୁଣଙ୍କ ଦନ୍ତ ଚିକିତ୍ସାଳୟ<br />ଫାଣ୍ଡିଛକ, ବାଲେଶ୍ୱର<br />ଓଡ଼ିଶା, ଭାରତ",
      "foot.talk": "କଥା ହୁଅନ୍ତୁ",
      "foot.wa": "ହ୍ୱାଟସଆପ୍ କରନ୍ତୁ",
      "foot.explore": "ଦେଖନ୍ତୁ",
      "foot.copy": "ତରୁଣଙ୍କ ଦନ୍ତ ଚିକିତ୍ସାଳୟ, ଫାଣ୍ଡିଛକ",
      "foot.disc": "ଦାନ୍ତ ମାନଚିତ୍ର କେବଳ ଏକ ଗାଇଡ୍, ରୋଗ ନିର୍ଣ୍ଣୟ ନୁହେଁ",
      "foot.top": "ଉପରକୁ ଫେରନ୍ତୁ ↑",

      /* mobile bar */
      "mb.call": "ଫୋନ୍",
      "mb.wa": "ହ୍ୱାଟସଆପ୍",
      "mb.book": "ବୁକ୍ କରନ୍ତୁ"
    }
  };

  /* ---------- the default mix: ଓଡ଼ିଆ + English ---------- */
  page.mix = {
    "skip": EN,
    "brand.sub": "Dental Clinic · ଫାଣ୍ଡିଛକ",
    "nav.map": EN,
    "nav.treat": EN,
    "nav.shade": EN,
    "nav.book": "Book କରନ୍ତୁ",
    "nav.faq": "FAQ",

    "hero.meta1": "Patient chart — ଆପଣ",
    "hero.meta3": EN,
    "hero.eyebrow": "ଫାଣ୍ଡିଛକରେ family dentistry",
    "hero.l2": "ସବୁଠୁ ଶାନ୍ତ",
    "hero.l3": "<em>chair" + SWASH + "</em>.",
    "hero.lede": "ସମଗ୍ର ପରିବାର ପାଇଁ କୋମଳ, ଧୀରସ୍ଥିର dental care — ଶିଶୁର ପ୍ରଥମ check-up ଠାରୁ ସମ୍ପୂର୍ଣ୍ଣ smile makeover ପର୍ଯ୍ୟନ୍ତ। କିଛି ବି କରିବା ପୂର୍ବରୁ ଆମେ ସବୁକିଛି ବୁଝାଇ କହୁ।",
    "hero.cta2": "ଯେଉଁଠି ଯନ୍ତ୍ରଣା, ସେଠି tap କରନ୍ତୁ",
    "hero.p2": EN,
    "anno.enamel": EN,
    "anno.dentine": EN,
    "anno.pulp": EN,
    "anno.root": EN,
    "mq.1": EN, "mq.3": EN, "mq.5": EN, "mq.7": EN, "mq.9": EN, "mq.11": EN,

    "map.kicker": EN,
    "map.h2": "ଯେଉଁଠି ଯନ୍ତ୍ରଣା, ସେଠି <em>tap</em> କରନ୍ତୁ।",
    "map.lede": "Chart ରୁ ଗୋଟିଏ ଦାନ୍ତ ବାଛନ୍ତୁ, କ'ଣ ଅନୁଭବ କରୁଛନ୍ତି କୁହନ୍ତୁ — ଏହାର ସାଧାରଣ ଅର୍ଥ କ'ଣ ଏବଂ visit କିପରି ହେବ, ଆମେ ଦେଖାଇବୁ।",
    "map.explore": EN,
    "map.brush": EN,
    "map.hint": EN,
    "map.often": EN,
    "map.next": EN,
    "brush.label": "Glow ସହିତ brush କରନ୍ତୁ",
    "brush.reset": EN,

    "treat.kicker": EN,
    "treat.h2": "ଆପଣଙ୍କ ହସ ପାଇଁ ଯାହା ଦରକାର, <em>under one roof.</em>",
    "treat.lede": "ବାରଟି treatment, ଗୋଟିଏ ପରିଚିତ chair। ଯେକୌଣସିଟି ଖୋଲି ଦେଖନ୍ତୁ ଏଥିରେ କ'ଣ ହୁଏ ଓ ସାଧାରଣତଃ କେତେ ଥର ଆସିବାକୁ ପଡ଼େ।",
    "f.everyday": EN, "f.repair": EN, "f.replace": EN, "f.align": EN,
    "tag.everyday": EN, "tag.repair": EN, "tag.replace": EN, "tag.remove": EN, "tag.align": EN, "tag.brighten": EN,
    "t1.n": EN, "t2.n": EN, "t3.n": EN, "t4.n": EN, "t5.n": EN, "t6.n": EN,
    "t7.n": EN, "t8.n": EN, "t9.n": EN, "t10.n": EN, "t11.n": EN, "t12.n": EN,
    "t1.d": "ଦାନ୍ତ, ମାଢ଼ି, bite ଓ ପୁରୁଣା filling ର ପୂର୍ଣ୍ଣ ଯାଞ୍ଚ — X-ray କେବଳ ଦରକାର ହେଲେ। ଆମେ ଯାହା ଦେଖୁ, ଆପଣ ତାହାର photo ଦେଖିବେ।",
    "t2.d": "Brush ରେ ଯାଉନଥିବା କଠିନ tartar ହଟାଏ, ମାଢ଼ିରୁ ରକ୍ତ ବାହାରିବା କମାଏ ଏବଂ ଦାନ୍ତକୁ କାଚ ପରି ମସୃଣ କରେ।",
    "t3.d": "ଖୁସିର ପ୍ରଥମ visit, fluoride, sealant ଓ କ୍ଷୀର ଦାନ୍ତ ପାଇଁ କୋମଳ filling — ଛୋଟମାନେ ଯେମିତି ସହଜ ଅନୁଭବ କରିବେ।",
    "t4.d": "ଆପଣଙ୍କ ଦାନ୍ତର shade ସହ ମେଳ ଖାଉଥିବା composite filling — ମରାମତି ହସରେ ମିଶିଯାଏ।",
    "t5.d": "ସଂକ୍ରମିତ ଦାନ୍ତକୁ ଉପାଡ଼ିବା ବଦଳରେ ବଞ୍ଚାଏ। ଆଧୁନିକ anaesthesia ଓ rotary instruments ଯୋଗୁଁ ଏହା ଲୋକେ ଭାବୁଥିବାଠାରୁ ବହୁତ କୋମଳ।",
    "t6.d": "Zirconia, ceramic ବା metal-ceramic cap ଯାହା ଦୁର୍ବଳ ଦାନ୍ତକୁ ସୁରକ୍ଷା ଦିଏ — କିମ୍ବା ହଜିଥିବା ଦାନ୍ତର ଫାଙ୍କ ଭରେ।",
    "t7.d": "ହାଡ଼ ସହ ମିଶିଯାଉଥିବା titanium root, ଉପରେ ପ୍ରାକୃତିକ ଦେଖାଯାଉଥିବା crown। ନୂଆ ଦାନ୍ତ ଗଜାଇବାର ସବୁଠୁ ନିକଟତମ ଉପାୟ।",
    "t8.d": "ଆରାମଦାୟକ full ବା partial denture, flexible option ସହ — ଠିକ୍ fit ହେବା ଓ ଆପଣଙ୍କ ପରି ଦେଖାଯିବା ପାଇଁ ତିଆରି।",
    "t9.d": "ଯେତେବେଳେ ଦାନ୍ତ ବଞ୍ଚାଇ ହେବ ନାହିଁ, କୋମଳ ଭାବେ ଉପାଡ଼ିବା — ଅଟକି ରହିଥିବା wisdom tooth ସମେତ — ଲିଖିତ aftercare ନିର୍ଦ୍ଦେଶ ସହ।",
    "t10.d": "ଗଦାଗଦି ଦାନ୍ତ ସିଧା କରିବା, ଫାଙ୍କ ବନ୍ଦ କରିବା ଓ bite ଠିକ୍ କରିବା ପାଇଁ metal, ceramic ବା ପ୍ରାୟ ଅଦୃଶ୍ୟ aligners — କିଶୋର ଓ ବୟସ୍କଙ୍କ ପାଇଁ।",
    "t11.d": "Clinic ରେ professional whitening — ବର୍ଷ ବର୍ଷର ଚା, କଫି, ତମାଖୁ ଓ ପାନ ଦାଗକୁ ସୁରକ୍ଷିତ ଭାବେ ହଟାଏ। ତଳେ Shade Studio ରେ try କରି ଦେଖନ୍ତୁ।",
    "t12.d": "ପତଳା porcelain ବା composite veneer ଦ୍ୱାରା ଆକାର ସୁଧାରିବା, ଫାଙ୍କ ବନ୍ଦ କରିବା ଓ ରଙ୍ଗ ସମାନ କରିବା — ଏକାଠି plan, ଆଗରୁ preview।",

    "shade.kicker": EN,
    "shade.h2": "ନିଜ ଦାନ୍ତର shade ଖୋଜନ୍ତୁ।<br /><em>Then a brighter one.</em>",
    "shade.intro": "Dentist ମାନେ 16-tab shade guide ରେ ଦାନ୍ତର ରଙ୍ଗ ମିଳାନ୍ତି। ଆଜି ଆପଣଙ୍କ ଦାନ୍ତ ସହ ସବୁଠୁ ମିଳୁଥିବା tab ଛୁଅଁନ୍ତୁ, ତା'ପରେ ହସ ଉପରେ drag କରି professional whitening ର preview ଦେଖନ୍ତୁ।",
    "shade.after": "Whitening ପରେ*",
    "shade.shift": EN,

    "visit.kicker": EN,
    "visit.h2": "ଚାରୋଟି step। <em>No surprises.</em>",
    "visit.lede": "ପ୍ରଥମ message ଠାରୁ follow-up call ପର୍ଯ୍ୟନ୍ତ, ଠିକ୍ କ'ଣ ହୁଏ ଏଠି ଦେଖନ୍ତୁ — ଡରିବାର କିଛି ନାହିଁ।",
    "s1.w": EN,
    "s1.p": "WhatsApp ରେ message କରନ୍ତୁ ବା call କରନ୍ତୁ। କ'ଣ ଅସୁବିଧା କୁହନ୍ତୁ, ଆମେ ଆପଣଙ୍କ ସୁବିଧା ଅନୁସାରେ slot ଖୋଜିବୁ।",
    "s2.w": EN,
    "s2.h": "ଧୀରସ୍ଥିର check-up",
    "s2.p": "ଆମେ ଦେଖୁ, photo ନେଉ ଓ ବୁଝାଉ। ଆମେ ଯାହା ଦେଖୁ ଆପଣ screen ରେ ଦେଖନ୍ତି — jargon ନାହିଁ, ତରବର ନାହିଁ।",
    "s3.w": EN,
    "s3.h": "ସରଳ ଭାଷାରେ plan",
    "s3.p": "ଆପଣଙ୍କ option, ସମୟ ଓ ଖର୍ଚ୍ଚ — କିଛି ଆରମ୍ଭ ହେବା ପୂର୍ବରୁ ଲିଖିତ ଭାବେ। କୌଣସି pressure ନାହିଁ।",
    "s4.w": EN,
    "s4.h": "Care, ତା'ପରେ aftercare",
    "s4.p": "କୋମଳ treatment, ଘରକୁ ନେବା ପାଇଁ ସ୍ପଷ୍ଟ ନିର୍ଦ୍ଦେଶ, ଏବଂ ଆପଣ ଠିକ୍ ଅଛନ୍ତି କି ନାହିଁ ଜାଣିବାକୁ follow-up call।",

    "doc.label": EN,
    "doc.name": EN,
    "doc.role": "Founder ଓ lead dentist · TARUN'S Dental Clinic, ଫାଣ୍ଡିଛକ",
    "doc.alt": EN,
    "clinic.kicker": EN,
    "clinic.h2": "ପଡ଼ୋଶୀ clinic, <em>big on care.</em>",
    "pr1.h": EN,
    "pr2.h": EN,
    "pr2.p": "ପ୍ରତ୍ୟେକ ରୋଗୀଙ୍କ ପାଇଁ autoclave ହୋଇଥିବା sealed instruments ଓ ନୂଆ disposables।",
    "pr3.h": EN,
    "pr3.p": "Injection ପୂର୍ବରୁ numbing gel, ଏବଂ ହାତ ଉଠାଇଲେ ଯେକୌଣସି ସମୟରେ break।",
    "pr4.h": EN,
    "pr4.p": "Treatment ଆରମ୍ଭ ପୂର୍ବରୁ written estimate। ପରେ କୌଣସି surprise charge ନାହିଁ।",

    "book.kicker": EN,
    "book.h2": "ଦିନ ବାଛନ୍ତୁ। <em>We'll do the rest.</em>",
    "book.lede": "ଆପଣଙ୍କ request ସିଧା clinic ର WhatsApp କୁ ଯିବ। ଠିକ୍ ସମୟ confirm କରିବାକୁ ଆମେ ଆପଣଙ୍କୁ message କରିବୁ।",
    "f.namePh": EN,
    "f.phone": EN,
    "f.phonePh": EN,
    "f.note": "ଆଉ କିଛି ଜଣାଇବାକୁ ଚାହାଁନ୍ତି? <i>(optional)</i>",
    "f.notePh": "Allergy, medicine, injection କୁ ଡର…",
    "f.submit": "WhatsApp ରେ request ପଠାନ୍ତୁ",
    "f.call": "Call କରିବାକୁ ଚାହାଁନ୍ତି?",
    "pill.from": EN,
    "pass.kind": EN,
    "pass.patient": EN,
    "pass.concern": EN,
    "pass.tooth": EN,
    "pass.date": EN,
    "pass.slot": EN,
    "pass.stamp": "Requested<small>WhatsApp ରେ confirm କରିବୁ</small>",
    "pass.note": "Live preview · ଲେଖିଲେ ବଦଳେ",

    "find.kicker": EN,
    "find.h2": "ଆମେ ଏଠି, <em>Fandichaka</em> ରେ।",
    "find.address": "TARUN'S Dental Clinic<br />Fandichaka, Baleswar<br />ଫାଣ୍ଡିଛକ, ବାଲେଶ୍ୱର · ଓଡ଼ିଶା",
    "find.dir": "Directions ଦେଖନ୍ତୁ",
    "find.call": "Clinic କୁ call କରନ୍ତୁ",
    "find.hours": EN,
    "find.badge": EN,

    "faq.kicker": EN,
    "faq.h2": "<em>Waiting room</em> ରେ ପଚରାଯାଉଥିବା ପ୍ରଶ୍ନ।",
    "faq.q1": "Root canal ରେ ଯନ୍ତ୍ରଣା ହୁଏ କି?",
    "faq.a1": "ଲୋକେ ଯେତେ ଭାବନ୍ତି, ତାଠାରୁ ବହୁତ କମ୍। ଆଧୁନିକ local anaesthesia ସହ ଅଧିକାଂଶ ଲୋକ ଯନ୍ତ୍ରଣା ନୁହେଁ, କେବଳ ଟିକେ ଚାପ ଅନୁଭବ କରନ୍ତି — ଏବଂ treatment ସାଧାରଣତଃ ସେହି ଯନ୍ତ୍ରଣାକୁ ଶେଷ କରେ ଯାହା ପାଇଁ ସେମାନେ ଆସିଥିଲେ। ଯେକୌଣସି ସମୟରେ break ପାଇଁ ହାତ ଉଠାନ୍ତୁ।",
    "faq.q2": "କେତେ ଦିନରେ ଥରେ check-up ଓ cleaning କରାଇବା ଉଚିତ?",
    "faq.a2": "ଅଧିକାଂଶ ଲୋକଙ୍କ ପାଇଁ ପ୍ରତି ଛଅ ମାସରେ ଥରେ। ମାଢ଼ି ସମସ୍ୟା, diabetes ବା braces ଥିଲେ ଆହୁରି ଘନ ଘନ ଆସିବାକୁ କହିପାରୁ — ଆପଣଙ୍କ ପାଇଁ କ'ଣ ଠିକ୍, ଆମେ କହିବୁ।",
    "faq.q3": "ମୋ ପିଲାକୁ ପ୍ରଥମେ କେବେ dentist ଙ୍କ ପାଖକୁ ନେବି?",
    "faq.a3": "ପ୍ରଥମ ଜନ୍ମଦିନ ସୁଦ୍ଧା, କିମ୍ବା ପ୍ରଥମ ଦାନ୍ତ ବାହାରିବାର ଛଅ ମାସ ଭିତରେ। ପ୍ରଥମ visit ଛୋଟ ଓ ଖେଳ ଭଳି ହୁଏ, ଯାହା ପିଲାମାନଙ୍କୁ dentist ଙ୍କୁ ନ ଡରି ବଡ଼ ହେବାରେ ସାହାଯ୍ୟ କରେ।",
    "faq.q4": "Dental emergency ରେ କ'ଣ କରିବି?",
    "faq.a4": "ତୁରନ୍ତ ଆମକୁ call କରନ୍ତୁ। ଦାନ୍ତ ଖସି ପଡ଼ିଲେ, ତାକୁ କ୍ଷୀରରେ ଓଦା ରଖନ୍ତୁ ଏବଂ ଯଥାଶୀଘ୍ର ଆସନ୍ତୁ। ମୁହଁ ବହୁତ ଫୁଲିଲେ ବା ରକ୍ତ ବନ୍ଦ ନ ହେଲେ, ଅପେକ୍ଷା କରନ୍ତୁ ନାହିଁ।",
    "faq.q5": "Treatment ଆରମ୍ଭ ପୂର୍ବରୁ ଖର୍ଚ୍ଚ ଜାଣିପାରିବି କି?",
    "faq.a5": "ହଁ। Check-up ପରେ ଆମେ ଆପଣଙ୍କୁ ସବୁ option ବୁଝାଇବୁ ଏବଂ written estimate ଦେବୁ। Plan ରେ ଆପଣ ସନ୍ତୁଷ୍ଟ ନ ହେବା ପର୍ଯ୍ୟନ୍ତ କିଛି ଆରମ୍ଭ ହେବ ନାହିଁ।",
    "faq.q6": "Teeth whitening ସୁରକ୍ଷିତ କି?",
    "faq.a6": "Dentist ଙ୍କ ତତ୍ତ୍ୱାବଧାନରେ professional whitening ଅଧିକାଂଶ ଲୋକଙ୍କ ପାଇଁ ସୁରକ୍ଷିତ। କିଛି ଦିନ ପାଇଁ ଟିକେ sensitivity ହେବା ସାଧାରଣ, ଯାହା ନିଜେ ଠିକ୍ ହୋଇଯାଏ। ଆମେ ପ୍ରଥମେ ଆପଣଙ୍କ ଦାନ୍ତ ଓ ମାଢ଼ି check କରିବୁ।",

    "foot.alt": EN,
    "foot.h2": "ଆପଣଙ୍କ ହସର ପରବର୍ତ୍ତୀ ଅଧ୍ୟାୟ, <em>just one tap away.</em>",
    "foot.visit": EN,
    "foot.addr": "TARUN'S Dental Clinic<br />Fandichaka, Baleswar<br />ଫାଣ୍ଡିଛକ, ବାଲେଶ୍ୱର · ଓଡ଼ିଶା",
    "foot.talk": EN,
    "foot.wa": "WhatsApp କରନ୍ତୁ",
    "foot.explore": EN,
    "foot.copy": EN,
    "foot.top": EN,
    "mb.call": EN,
    "mb.wa": EN,
    "mb.book": "Book କରନ୍ତୁ"
  };

  /* ---------- text built by main.js ---------- */
  var ui = {
    en: {
      title: "TARUN'S Dental Clinic — Fandichaka, Baleswar",
      clinic: "TARUN'S Dental Clinic",
      menuOpen: "Open menu",
      menuClose: "Close menu",
      days: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      daysShort: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
      months: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
      monthsShort: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
      today: "Today",
      tomorrowShort: "Tmrw",
      closed: "Closed",
      statusOpen: "Open now · until {t}",
      statusClosed: "Closed · opens {when}",
      whenToday: "{t}",
      whenTomorrow: "tomorrow {t}",
      whenDay: "{d} {t}",

      quad: { 1: "Upper right", 2: "Upper left", 3: "Lower left", 4: "Lower right" },
      pos: ["", "central incisor", "lateral incisor", "canine", "first premolar", "second premolar", "first molar", "second molar", "wisdom tooth"],
      toothAria: "Tooth {id}: {name}",
      typeLine: "{type} · Quadrant {q} · FDI {id}",
      selected: "Selected",
      bookTooth: "Book a check for tooth {id}",
      types: {
        incisor: {
          label: "Incisor",
          does: "Your front teeth slice through food — and frame your smile every time you laugh.",
          fact: "The teeth most often chipped by falls, cricket balls and bottle-opening. (Please use an opener.)",
          common: ["Chips & cracks", "Gaps", "Crowding", "Stains"]
        },
        canine: {
          label: "Canine",
          does: "The cornerstones of your smile. They grip and tear, and guide your jaw as it slides side to side.",
          fact: "Upper canines have the longest roots in your mouth — one reason dentists fight hard to save them.",
          common: ["Gum recession", "Wear", "Sensitivity", "Impacted canine"]
        },
        premolar: {
          label: "Premolar",
          does: "Half tearer, half grinder — premolars pass food from your canines back to your molars.",
          fact: "Small notches near the gum line here are a classic cause of sensitivity to cold water.",
          common: ["Cavities between teeth", "Gum-line notches", "Sensitivity", "Cracks"]
        },
        molar: {
          label: "Molar",
          does: "The heavy lifters. Broad, grooved surfaces that grind every meal into something you can swallow.",
          fact: "Deep grooves trap food easily, so molars are among the most cavity-prone teeth — and where most root canals happen.",
          common: ["Deep cavities", "Root canal", "Cracked cusps", "Old fillings"]
        },
        wisdom: {
          label: "Third molar",
          does: "Wisdom teeth sit at the very back and usually arrive between 17 and 25 — if they arrive at all.",
          fact: "Many jaws simply don't have room for them, so they get stuck (impacted) and trap food under the gum.",
          common: ["Impaction", "Gum-flap infection", "Crowding", "Hard to clean"]
        }
      },
      symptoms: {
        bite: "Pain when biting",
        cold: "Sensitive to cold or sweet",
        ache: "Ache that lingers or wakes me",
        gums: "Bleeding gums",
        swell: "Swelling",
        chip: "Chipped or broken",
        missing: "Missing tooth",
        colour: "Discoloured"
      },
      urgency: { routine: "Routine — book when it suits you", soon: "See us within a few days", today: "Call us today" },
      advice: {
        bite: { cause: "A crack, a deep cavity, or a filling that sits a little high.", next: "An exam and X-ray. Often a filling or crown — sometimes a root canal." },
        cold: { cause: "Worn enamel, an exposed root surface or an early cavity.", next: "Desensitising care or a small filling — usually done in one visit." },
        ache: { cause: "Inflammation of the nerve (pulp) inside the tooth.", next: "A root canal evaluation. The sooner it's seen, the simpler it is." },
        gums: { cause: "Gingivitis — plaque and tartar irritating the gum line.", next: "Scaling and polishing, plus a home-care routine that actually works." },
        swell: { cause: "A possible infection or abscess.", causeWisdom: "Often an infected gum flap over a wisdom tooth (pericoronitis).", next: "Call us today. Swelling shouldn't be left to settle on its own." },
        chip: { cause: "An accident, night-time grinding, or an old filling that has weakened the tooth.", nextFront: "Tooth-coloured bonding or a veneer to rebuild the edge.", next: "A filling or a crown to protect what's left." },
        missing: { cause: "An old extraction, an injury, or a tooth that never formed.", next: "An implant, bridge or denture — we'll compare all three honestly.", causeWisdom: "Plenty of people never develop all four wisdom teeth.", nextWisdom: "Usually nothing to fix — we'll simply confirm it on an X-ray." },
        colour: { causeFront: "Surface stains from tea, tobacco or paan — or an old knock, if just one tooth has darkened.", nextFront: "Cleaning and whitening. A single dark tooth needs a quick nerve check.", cause: "Staining in the grooves — or decay hiding underneath it.", next: "An exam to tell the two apart, then a clean or a small filling." }
      },
      brush: {
        start: "Start brushing", pause: "Pause", resume: "Resume", again: "Brush again",
        ready: "Ready?", done: "Done!", twoMin: "2 minutes",
        idle: "Thirty seconds for each corner of your mouth. Press start and follow the glowing teeth on the chart.",
        doneTip: "Sparkling. That's a full two minutes — see you again tonight.",
        tips: {
          1: "Upper right: outsides, insides and chewing surfaces. Small circles, bristles angled 45° to the gum.",
          2: "Upper left: reach all the way to the back of the last molar.",
          3: "Lower left: tilt the brush into the gum line — gently, no scrubbing.",
          4: "Lower right: finish with the insides of your front teeth."
        }
      },
      shadeShift: "{n} tabs lighter",
      shadeBest: "Already brightest",
      shadeAria: "Shade {n}",
      concerns: { checkup: "Check-up", pain: "Tooth pain", cleaning: "Cleaning", braces: "Braces / aligners", implant: "Implant", whitening: "Whitening", kids: "Kid's visit", other: "Other" },
      slots: { am: "Morning", pm: "Evening" },
      slotShort: { am: "AM", pm: "PM" },
      passName: "Your name",
      pillText: "Tooth {id} · {name}",
      mapNote: "Smile Map: {s} (tooth {id})",
      toast: {
        name: "Please tell us your <b>name</b>.",
        phone: "Please enter a valid <b>10-digit mobile number</b>.",
        day: "Please <b>pick a day</b> for your visit.",
        opening: "<b>Opening WhatsApp…</b> just press send and we'll confirm your time.",
        demo: "<b>Demo mode.</b> Add the clinic's WhatsApp number in js/main.js (CONFIG.whatsapp) to receive real requests."
      },
      msg: {
        hello: "Namaskar! I'd like to book a visit at TARUN'S Dental Clinic, Fandichaka.",
        name: "Name", mobile: "Mobile", concern: "Concern", tooth: "tooth", preferred: "Preferred", note: "Note"
      }
    },

    or: {
      title: "ତରୁଣଙ୍କ ଦନ୍ତ ଚିକିତ୍ସାଳୟ — ଫାଣ୍ଡିଛକ, ବାଲେଶ୍ୱର",
      clinic: "ତରୁଣଙ୍କ ଦନ୍ତ ଚିକିତ୍ସାଳୟ",
      menuOpen: "ମେନୁ ଖୋଲନ୍ତୁ",
      menuClose: "ମେନୁ ବନ୍ଦ କରନ୍ତୁ",
      days: ["ରବିବାର", "ସୋମବାର", "ମଙ୍ଗଳବାର", "ବୁଧବାର", "ଗୁରୁବାର", "ଶୁକ୍ରବାର", "ଶନିବାର"],
      daysShort: ["ରବି", "ସୋମ", "ମଙ୍ଗଳ", "ବୁଧ", "ଗୁରୁ", "ଶୁକ୍ର", "ଶନି"],
      months: ["ଜାନୁଆରୀ", "ଫେବୃଆରୀ", "ମାର୍ଚ୍ଚ", "ଅପ୍ରେଲ", "ମଇ", "ଜୁନ୍", "ଜୁଲାଇ", "ଅଗଷ୍ଟ", "ସେପ୍ଟେମ୍ବର", "ଅକ୍ଟୋବର", "ନଭେମ୍ବର", "ଡିସେମ୍ବର"],
      monthsShort: ["ଜାନୁ", "ଫେବୃ", "ମାର୍ଚ୍ଚ", "ଅପ୍ରେ", "ମଇ", "ଜୁନ୍", "ଜୁଲାଇ", "ଅଗ", "ସେପ୍ଟେ", "ଅକ୍ଟୋ", "ନଭେ", "ଡିସେ"],
      today: "ଆଜି",
      tomorrowShort: "କାଲି",
      closed: "ବନ୍ଦ",
      // clock times read the Odia way: ସକାଳ 10ଟା, ଦିନ 2ଟା, ସନ୍ଧ୍ୟା 5ଟା, ରାତି 9ଟା
      dayparts: { morning: "ସକାଳ", day: "ଦିନ", evening: "ସନ୍ଧ୍ୟା", night: "ରାତି" },
      oclock: "ଟା",
      statusOpen: "ଖୋଲା ଅଛି · {t} ପର୍ଯ୍ୟନ୍ତ",
      statusClosed: "ବନ୍ଦ · {when} ଖୋଲିବ",
      whenToday: "{t}ରେ",
      whenTomorrow: "କାଲି {t}ରେ",
      whenDay: "{d} {t}ରେ",

      quad: { 1: "ଉପର ଡାହାଣ", 2: "ଉପର ବାମ", 3: "ତଳ ବାମ", 4: "ତଳ ଡାହାଣ" },
      pos: ["", "ମଝି ସାମ୍ନା ଦାନ୍ତ", "ପାର୍ଶ୍ୱ ସାମ୍ନା ଦାନ୍ତ", "କେନାଇନ୍ ଦାନ୍ତ", "ପ୍ରଥମ ପ୍ରିମୋଲାର୍", "ଦ୍ୱିତୀୟ ପ୍ରିମୋଲାର୍", "ପ୍ରଥମ ମୋଲାର୍", "ଦ୍ୱିତୀୟ ମୋଲାର୍", "ଅକ୍କଲ ଦାନ୍ତ"],
      toothAria: "ଦାନ୍ତ {id}: {name}",
      typeLine: "{type} · ଭାଗ {q} · FDI {id}",
      selected: "ବଛାଯାଇଛି",
      bookTooth: "ଦାନ୍ତ {id} ଯାଞ୍ଚ ପାଇଁ ବୁକ୍ କରନ୍ତୁ",
      types: {
        incisor: {
          label: "ଇନସିଜର୍ (ସାମ୍ନା ଦାନ୍ତ)",
          does: "ସାମ୍ନା ଦାନ୍ତ ଖାଦ୍ୟ କାଟେ — ଆଉ ଆପଣ ହସିଲେ ପ୍ରଥମେ ଏହା ହିଁ ଦେଖାଯାଏ।",
          fact: "ପଡ଼ିଯିବା, କ୍ରିକେଟ୍ ବଲ୍ ବା ଦାନ୍ତରେ ବୋତଲ ଖୋଲିବା — ଏହି ଦାନ୍ତ ସବୁଠୁ ଅଧିକ ଭାଙ୍ଗେ। (ଦୟାକରି ଓପନର୍ ବ୍ୟବହାର କରନ୍ତୁ।)",
          common: ["ଭଙ୍ଗା ଓ ଫାଟ", "ଫାଙ୍କ", "ଗଦାଗଦି ଦାନ୍ତ", "ଦାଗ"]
        },
        canine: {
          label: "କେନାଇନ୍",
          does: "ଆପଣଙ୍କ ହସର କୋଣ-ପଥର। ଏମାନେ ଧରନ୍ତି ଓ ଚିରନ୍ତି, ଏବଂ ପାଟି ଏପଟ-ସେପଟ ହେଲେ ତାକୁ ବାଟ ଦେଖାନ୍ତି।",
          fact: "ଉପର କେନାଇନ୍‌ର ମୂଳ ପାଟିରେ ସବୁଠୁ ଲମ୍ବା — ସେଥିପାଇଁ ଡାକ୍ତରମାନେ ଏହାକୁ ବଞ୍ଚାଇବାକୁ ବହୁତ ଚେଷ୍ଟା କରନ୍ତି।",
          common: ["ମାଢ଼ି ତଳକୁ ଖସିବା", "ଘଷି ହୋଇଯିବା", "ଶିରଶିରା", "ଅଟକି ରହିଥିବା କେନାଇନ୍"]
        },
        premolar: {
          label: "ପ୍ରିମୋଲାର୍",
          does: "ଅଧା ଚିରିବା, ଅଧା ପେଷିବା — ପ୍ରିମୋଲାର୍ ଖାଦ୍ୟକୁ କେନାଇନ୍‌ରୁ ମୋଲାର୍ ପାଖକୁ ପଠାଏ।",
          fact: "ଏଠାରେ ମାଢ଼ି ପାଖରେ ଛୋଟ ଖୋଳ ଥଣ୍ଡା ପାଣିରେ ଶିରଶିରା ହେବାର ଏକ ସାଧାରଣ କାରଣ।",
          common: ["ଦାନ୍ତ ମଝିରେ କ୍ଷୟ", "ମାଢ଼ି ପାଖରେ ଖୋଳ", "ଶିରଶିରା", "ଫାଟ"]
        },
        molar: {
          label: "ମୋଲାର୍",
          does: "ଭାରି କାମର ଦାନ୍ତ। ଚଉଡ଼ା, ଖାଞ୍ଜଯୁକ୍ତ ପୃଷ୍ଠ ପ୍ରତି ଖାଦ୍ୟକୁ ପେଷି ଗିଳିବା ଯୋଗ୍ୟ କରେ।",
          fact: "ଗଭୀର ଖାଞ୍ଜରେ ସହଜରେ ଖାଦ୍ୟ ଅଟକେ, ତେଣୁ ମୋଲାର୍‌ରେ କ୍ଷୟ ସବୁଠୁ ଅଧିକ ହୁଏ — ଅଧିକାଂଶ ରୁଟ୍ କେନାଲ୍ ମଧ୍ୟ ଏଠାରେ ହୁଏ।",
          common: ["ଗଭୀର କ୍ଷୟ", "ରୁଟ୍ କେନାଲ୍", "ଫାଟିଥିବା ଦାନ୍ତ", "ପୁରୁଣା ଫିଲିଂ"]
        },
        wisdom: {
          label: "ତୃତୀୟ ମୋଲାର୍",
          does: "ଅକ୍କଲ ଦାନ୍ତ ସବୁଠୁ ପଛରେ ଥାଏ ଏବଂ ସାଧାରଣତଃ 17ରୁ 25 ବର୍ଷ ମଧ୍ୟରେ ବାହାରେ — ଯଦି ବାହାରେ।",
          fact: "ଅନେକଙ୍କ ପାଟିରେ ଏଥିପାଇଁ ଜାଗା ନଥାଏ, ତେଣୁ ଏହା ଅଟକି ଯାଏ (ଇମ୍ପାକ୍ଟେଡ୍) ଏବଂ ମାଢ଼ି ତଳେ ଖାଦ୍ୟ ଜମେ।",
          common: ["ଅଟକି ରହିବା", "ମାଢ଼ିରେ ସଂକ୍ରମଣ", "ଗଦାଗଦି", "ସଫା କରିବା କଷ୍ଟ"]
        }
      },
      symptoms: {
        bite: "କାମୁଡ଼ିଲେ ଯନ୍ତ୍ରଣା",
        cold: "ଥଣ୍ଡା ବା ମିଠାରେ ଶିରଶିରା",
        ache: "ଲଗାତାର ବିନ୍ଧା, ରାତିରେ ନିଦ ଭାଙ୍ଗେ",
        gums: "ମାଢ଼ିରୁ ରକ୍ତ",
        swell: "ଫୁଲା",
        chip: "ଭାଙ୍ଗିଯାଇଛି",
        missing: "ଦାନ୍ତ ନାହିଁ",
        colour: "ରଙ୍ଗ ବଦଳିଛି"
      },
      urgency: { routine: "ସାଧାରଣ — ସୁବିଧା ଅନୁସାରେ ବୁକ୍ କରନ୍ତୁ", soon: "କିଛି ଦିନ ଭିତରେ ଆସନ୍ତୁ", today: "ଆଜି ହିଁ ଫୋନ୍ କରନ୍ତୁ" },
      advice: {
        bite: { cause: "ଫାଟ, ଗଭୀର କ୍ଷୟ, କିମ୍ବା ଟିକେ ଉଚ୍ଚା ହୋଇଥିବା ଫିଲିଂ।", next: "ଯାଞ୍ଚ ଓ ଏକ୍ସ-ରେ। ପ୍ରାୟତଃ ଫିଲିଂ ବା କ୍ରାଉନ୍ — କେବେକେବେ ରୁଟ୍ କେନାଲ୍।" },
        cold: { cause: "ଘଷି ହୋଇଥିବା ଏନାମେଲ୍, ଖୋଲା ମୂଳ, ବା ପ୍ରାରମ୍ଭିକ କ୍ଷୟ।", next: "ଶିରଶିରା କମାଇବା ଚିକିତ୍ସା ବା ଛୋଟ ଫିଲିଂ — ସାଧାରଣତଃ ଗୋଟିଏ ଭେଟରେ।" },
        ache: { cause: "ଦାନ୍ତ ଭିତରର ସ୍ନାୟୁ (ପଲ୍ପ)ରେ ପ୍ରଦାହ।", next: "ରୁଟ୍ କେନାଲ୍ ଯାଞ୍ଚ। ଯେତେ ଶୀଘ୍ର ଦେଖାଇବେ, ସେତେ ସହଜ।" },
        gums: { cause: "ଜିଞ୍ଜିଭାଇଟିସ୍ — ମାଢ଼ି ଧାରରେ ମଇଳା ଓ ଟାର୍ଟାର ଜମିବା।", next: "ସ୍କେଲିଂ ଓ ପଲିସିଂ, ସହିତ ଘରେ ଠିକ୍ ଯତ୍ନର ଉପାୟ।" },
        swell: { cause: "ସମ୍ଭବତଃ ସଂକ୍ରମଣ ବା ପୂଜ (ଆବସେସ୍)।", causeWisdom: "ପ୍ରାୟତଃ ଅକ୍କଲ ଦାନ୍ତ ଉପରେ ମାଢ଼ିରେ ସଂକ୍ରମଣ (ପେରିକରୋନାଇଟିସ୍)।", next: "ଆଜି ହିଁ ଫୋନ୍ କରନ୍ତୁ। ଫୁଲାକୁ ନିଜେ ଭଲ ହେବା ପାଇଁ ଛାଡ଼ନ୍ତୁ ନାହିଁ।" },
        chip: { cause: "ଦୁର୍ଘଟଣା, ରାତିରେ ଦାନ୍ତ ଘଷିବା, ବା ପୁରୁଣା ଫିଲିଂ ଯୋଗୁଁ ଦୁର୍ବଳ ଦାନ୍ତ।", nextFront: "ଦାନ୍ତ ରଙ୍ଗର ବଣ୍ଡିଂ ବା ଭିନିୟର୍ ଦ୍ୱାରା ଧାରକୁ ପୁଣି ଗଢ଼ାଯାଏ।", next: "ବାକି ଅଂଶକୁ ସୁରକ୍ଷା ଦେବା ପାଇଁ ଫିଲିଂ ବା କ୍ରାଉନ୍।" },
        missing: { cause: "ପୁରୁଣା ଦାନ୍ତ ଉପାଡ଼ିବା, ଆଘାତ, ବା ଦାନ୍ତ କେବେ ଗଢ଼ି ନଥିଲା।", next: "ଇମ୍ପ୍ଲାଣ୍ଟ, ବ୍ରିଜ୍ ବା ଡେଞ୍ଚର — ତିନିଟିକୁ ସଚ୍ଚୋଟ ଭାବେ ତୁଳନା କରିବୁ।", causeWisdom: "ଅନେକଙ୍କର ଚାରୋଟି ଯାକ ଅକ୍କଲ ଦାନ୍ତ କେବେ ବାହାରେ ନାହିଁ।", nextWisdom: "ସାଧାରଣତଃ କିଛି କରିବାକୁ ପଡ଼େ ନାହିଁ — ଏକ୍ସ-ରେରେ କେବଳ ନିଶ୍ଚିତ କରିବୁ।" },
        colour: { causeFront: "ଚା, ତମାଖୁ ବା ପାନର ଦାଗ — କିମ୍ବା କେବଳ ଗୋଟିଏ ଦାନ୍ତ କଳା ହୋଇଥିଲେ ପୁରୁଣା ଆଘାତ।", nextFront: "ସଫା ଓ ହ୍ୱାଇଟନିଂ। ଗୋଟିଏ କଳା ଦାନ୍ତ ହେଲେ ସ୍ନାୟୁ ଯାଞ୍ଚ ଦରକାର।", cause: "ଖାଞ୍ଜରେ ଦାଗ — କିମ୍ବା ତା' ତଳେ ଲୁଚିଥିବା କ୍ଷୟ।", next: "ଦୁଇଟିକୁ ଅଲଗା କରି ଜାଣିବା ପାଇଁ ଯାଞ୍ଚ, ତା'ପରେ ସଫା ବା ଛୋଟ ଫିଲିଂ।" }
      },
      brush: {
        start: "ବ୍ରଶ୍ ଆରମ୍ଭ କରନ୍ତୁ", pause: "ବିରତି", resume: "ଜାରି ରଖନ୍ତୁ", again: "ପୁଣି ବ୍ରଶ୍ କରନ୍ତୁ",
        ready: "ପ୍ରସ୍ତୁତ?", done: "ହୋଇଗଲା!", twoMin: "2 ମିନିଟ୍",
        idle: "ପାଟିର ପ୍ରତ୍ୟେକ କୋଣ ପାଇଁ ତିରିଶ ସେକେଣ୍ଡ। ଆରମ୍ଭ ଦବାନ୍ତୁ ଏବଂ ଚାର୍ଟରେ ଜଳୁଥିବା ଦାନ୍ତକୁ ଅନୁସରଣ କରନ୍ତୁ।",
        doneTip: "ଝକଝକ! ପୂରା ଦୁଇ ମିନିଟ୍ ହୋଇଗଲା — ଆଜି ରାତିରେ ପୁଣି ଥରେ।",
        tips: {
          1: "ଉପର ଡାହାଣ: ବାହାର, ଭିତର ଓ ଚୋବାଇବା ପୃଷ୍ଠ। ଛୋଟ ଛୋଟ ଗୋଲାକାରରେ, ବ୍ରଶ୍‌କୁ ମାଢ଼ି ଆଡ଼କୁ 45° କୋଣରେ ଧରନ୍ତୁ।",
          2: "ଉପର ବାମ: ଶେଷ ମୋଲାର୍ ଦାନ୍ତର ପଛପଟ ପର୍ଯ୍ୟନ୍ତ ପହଞ୍ଚନ୍ତୁ।",
          3: "ତଳ ବାମ: ବ୍ରଶ୍‌କୁ ମାଢ଼ି ଧାର ଆଡ଼କୁ ଢଳାନ୍ତୁ — ଧୀରେ, ଜୋରରେ ଘଷନ୍ତୁ ନାହିଁ।",
          4: "ତଳ ଡାହାଣ: ସାମ୍ନା ଦାନ୍ତର ଭିତର ପଟ ସଫା କରି ଶେଷ କରନ୍ତୁ।"
        }
      },
      shadeShift: "{n} ଟ୍ୟାବ୍ ଉଜ୍ଜ୍ୱଳ",
      shadeBest: "ସବୁଠୁ ଉଜ୍ଜ୍ୱଳ",
      shadeAria: "ରଙ୍ଗ {n}",
      concerns: { checkup: "ଯାଞ୍ଚ", pain: "ଦାନ୍ତ ଯନ୍ତ୍ରଣା", cleaning: "ସଫା", braces: "ବ୍ରେସେସ୍ / ଆଲାଇନର୍", implant: "ଇମ୍ପ୍ଲାଣ୍ଟ", whitening: "ଦାନ୍ତ ଧଳା", kids: "ଶିଶୁଙ୍କ ପାଇଁ", other: "ଅନ୍ୟ" },
      slots: { am: "ସକାଳ", pm: "ସନ୍ଧ୍ୟା" },
      slotShort: { am: "ସକାଳ", pm: "ସନ୍ଧ୍ୟା" },
      passName: "ଆପଣଙ୍କ ନାମ",
      pillText: "ଦାନ୍ତ {id} · {name}",
      mapNote: "ଦାନ୍ତ ମାନଚିତ୍ର: {s} (ଦାନ୍ତ {id})",
      toast: {
        name: "ଦୟାକରି ଆପଣଙ୍କ <b>ନାମ</b> ଲେଖନ୍ତୁ।",
        phone: "ଦୟାକରି ସଠିକ୍ <b>10 ଅଙ୍କର ମୋବାଇଲ୍ ନମ୍ବର</b> ଦିଅନ୍ତୁ।",
        day: "ଦୟାକରି ଆସିବା ପାଇଁ <b>ଗୋଟିଏ ଦିନ</b> ବାଛନ୍ତୁ।",
        opening: "<b>ହ୍ୱାଟସଆପ୍ ଖୋଲୁଛି…</b> କେବଳ ପଠାନ୍ତୁ ଦବାନ୍ତୁ, ଆମେ ସମୟ ନିଶ୍ଚିତ କରିବୁ।",
        demo: "<b>ଡେମୋ ମୋଡ୍।</b> ପ୍ରକୃତ ଅନୁରୋଧ ପାଇବାକୁ js/main.js (CONFIG.whatsapp)ରେ ଚିକିତ୍ସାଳୟର ହ୍ୱାଟସଆପ୍ ନମ୍ବର ଯୋଡ଼ନ୍ତୁ।"
      },
      msg: {
        hello: "ନମସ୍କାର! ମୁଁ ଫାଣ୍ଡିଛକର ତରୁଣଙ୍କ ଦନ୍ତ ଚିକିତ୍ସାଳୟରେ ଆସିବା ପାଇଁ ସମୟ ବୁକ୍ କରିବାକୁ ଚାହେଁ।",
        name: "ନାମ", mobile: "ମୋବାଇଲ୍", concern: "ସମସ୍ୟା", tooth: "ଦାନ୍ତ", preferred: "ପସନ୍ଦର ସମୟ", note: "ଟିପ୍ପଣୀ"
      }
    }
  };

  /* ---------- the default mix: ଓଡ଼ିଆ pack with English where it reads naturally ---------- */
  function merge(base, over) {
    var out = {}, k;
    for (k in base) out[k] = base[k];
    for (k in over) {
      var b = out[k], o = over[k];
      out[k] = b && o && typeof b === "object" && typeof o === "object" && !Array.isArray(o) ? merge(b, o) : o;
    }
    return out;
  }

  ui.mix = merge(ui.or, {
    title: "TARUN'S Dental Clinic · ତରୁଣଙ୍କ ଦନ୍ତ ଚିକିତ୍ସାଳୟ — Fandichaka, Baleswar",
    menuOpen: ui.en.menuOpen,
    menuClose: ui.en.menuClose,
    statusOpen: "Open now · {t} ପର୍ଯ୍ୟନ୍ତ",
    statusClosed: "Closed · {when} ଖୋଲିବ",

    pos: ui.en.pos,                       // "ତଳ ବାମ first molar"
    typeLine: ui.en.typeLine,
    selected: ui.en.selected,
    bookTooth: "Tooth {id} ପାଇଁ check-up book କରନ୍ତୁ",
    types: {
      incisor: {
        label: "Incisor",
        fact: "ପଡ଼ିଯିବା, cricket ball ବା ଦାନ୍ତରେ bottle ଖୋଲିବା — ଏହି ଦାନ୍ତ ସବୁଠୁ ଅଧିକ ଭାଙ୍ଗେ। (ଦୟାକରି opener ବ୍ୟବହାର କରନ୍ତୁ।)",
        common: ["Chips & cracks", "ଫାଙ୍କ", "Crowding", "ଦାଗ"]
      },
      canine: {
        label: "Canine",
        fact: "ଉପର canine ର root ପାଟିରେ ସବୁଠୁ ଲମ୍ବା — ସେଥିପାଇଁ dentist ମାନେ ଏହାକୁ ବଞ୍ଚାଇବାକୁ ବହୁତ ଚେଷ୍ଟା କରନ୍ତି।",
        common: ["Gum recession", "ଘଷି ହୋଇଯିବା", "Sensitivity", "ଅଟକି ରହିଥିବା canine"]
      },
      premolar: {
        label: "Premolar",
        does: "ଅଧା ଚିରିବା, ଅଧା ପେଷିବା — premolar ଖାଦ୍ୟକୁ canine ରୁ molar ପାଖକୁ ପଠାଏ।",
        fact: "ଏଠାରେ gum line ପାଖରେ ଛୋଟ ଖୋଳ ଥଣ୍ଡା ପାଣିରେ sensitivity ର ଏକ ସାଧାରଣ କାରଣ।",
        common: ["ଦାନ୍ତ ମଝିରେ cavity", "Gum-line notches", "ଶିରଶିରା", "Cracks"]
      },
      molar: {
        label: "Molar",
        fact: "ଗଭୀର groove ରେ ସହଜରେ ଖାଦ୍ୟ ଅଟକେ, ତେଣୁ molar ରେ cavity ସବୁଠୁ ଅଧିକ ହୁଏ — ଅଧିକାଂଶ root canal ମଧ୍ୟ ଏଠାରେ ହୁଏ।",
        common: ["Deep cavities", "Root canal", "ଫାଟିଥିବା ଦାନ୍ତ", "ପୁରୁଣା filling"]
      },
      wisdom: {
        label: "Third molar",
        does: "Wisdom teeth ସବୁଠୁ ପଛରେ ଥାଏ ଏବଂ ସାଧାରଣତଃ 17ରୁ 25 ବର୍ଷ ମଧ୍ୟରେ ବାହାରେ — ଯଦି ବାହାରେ।",
        fact: "ଅନେକଙ୍କ ପାଟିରେ ଏଥିପାଇଁ ଜାଗା ନଥାଏ, ତେଣୁ ଏହା ଅଟକି ଯାଏ (impacted) ଏବଂ ମାଢ଼ି ତଳେ ଖାଦ୍ୟ ଜମେ।",
        common: ["Impaction", "ମାଢ଼ିରେ infection", "Crowding", "ସଫା କରିବା କଷ୍ଟ"]
      }
    },
    urgency: { routine: "Routine — ସୁବିଧା ଅନୁସାରେ book କରନ୍ତୁ", soon: "କିଛି ଦିନ ଭିତରେ ଆସନ୍ତୁ", today: "ଆଜି ହିଁ call କରନ୍ତୁ" },
    advice: {
      bite: { cause: "Crack, ଗଭୀର cavity, କିମ୍ବା ଟିକେ ଉଚ୍ଚା ହୋଇଥିବା filling।", next: "Exam ଓ X-ray। ପ୍ରାୟତଃ filling ବା crown — କେବେକେବେ root canal।" },
      cold: { cause: "ଘଷି ହୋଇଥିବା enamel, ଖୋଲା root, ବା ପ୍ରାରମ୍ଭିକ cavity।", next: "Desensitising care ବା ଛୋଟ filling — ସାଧାରଣତଃ ଗୋଟିଏ visit ରେ।" },
      ache: { cause: "ଦାନ୍ତ ଭିତରର nerve (pulp) ରେ ପ୍ରଦାହ।", next: "Root canal evaluation। ଯେତେ ଶୀଘ୍ର ଦେଖାଇବେ, ସେତେ ସହଜ।" },
      gums: { cause: "Gingivitis — ମାଢ଼ି ଧାରରେ plaque ଓ tartar ଜମିବା।", next: "Scaling ଓ polishing, ସହିତ ଘରେ ଠିକ୍ ଯତ୍ନର routine।" },
      swell: { cause: "ସମ୍ଭବତଃ infection ବା abscess।", causeWisdom: "ପ୍ରାୟତଃ wisdom tooth ଉପରେ ମାଢ଼ିରେ infection (pericoronitis)।", next: "ଆଜି ହିଁ call କରନ୍ତୁ। ଫୁଲାକୁ ନିଜେ ଭଲ ହେବା ପାଇଁ ଛାଡ଼ନ୍ତୁ ନାହିଁ।" },
      chip: { cause: "Accident, ରାତିରେ ଦାନ୍ତ ଘଷିବା, ବା ପୁରୁଣା filling ଯୋଗୁଁ ଦୁର୍ବଳ ଦାନ୍ତ।", nextFront: "Tooth-coloured bonding ବା veneer ଦ୍ୱାରା ଧାରକୁ ପୁଣି ଗଢ଼ାଯାଏ।", next: "ବାକି ଅଂଶକୁ ସୁରକ୍ଷା ଦେବା ପାଇଁ filling ବା crown।" },
      missing: { cause: "ପୁରୁଣା extraction, ଆଘାତ, ବା ଦାନ୍ତ କେବେ ଗଢ଼ି ନଥିଲା।", next: "Implant, bridge ବା denture — ତିନିଟିକୁ ସଚ୍ଚୋଟ ଭାବେ compare କରିବୁ।", causeWisdom: "ଅନେକଙ୍କର ଚାରୋଟି ଯାକ wisdom teeth କେବେ ବାହାରେ ନାହିଁ।", nextWisdom: "ସାଧାରଣତଃ କିଛି କରିବାକୁ ପଡ଼େ ନାହିଁ — X-ray ରେ କେବଳ confirm କରିବୁ।" },
      colour: { causeFront: "ଚା, ତମାଖୁ ବା ପାନର ଦାଗ — କିମ୍ବା କେବଳ ଗୋଟିଏ ଦାନ୍ତ କଳା ହୋଇଥିଲେ ପୁରୁଣା ଆଘାତ।", nextFront: "Cleaning ଓ whitening। ଗୋଟିଏ କଳା ଦାନ୍ତ ହେଲେ nerve check ଦରକାର।", cause: "Groove ରେ ଦାଗ — କିମ୍ବା ତା' ତଳେ ଲୁଚିଥିବା cavity।", next: "ଦୁଇଟିକୁ ଅଲଗା କରି ଜାଣିବା ପାଇଁ exam, ତା'ପରେ cleaning ବା ଛୋଟ filling।" }
    },
    brush: {
      start: ui.en.brush.start, pause: ui.en.brush.pause, resume: ui.en.brush.resume, again: ui.en.brush.again,
      ready: ui.en.brush.ready, done: ui.en.brush.done, twoMin: ui.en.brush.twoMin,
      idle: "ପାଟିର ପ୍ରତ୍ୟେକ କୋଣ ପାଇଁ 30 seconds। Start ଦବାନ୍ତୁ ଏବଂ chart ରେ glow କରୁଥିବା ଦାନ୍ତକୁ follow କରନ୍ତୁ।",
      doneTip: "ଝକଝକ! ପୂରା 2 minutes ହୋଇଗଲା — ଆଜି ରାତିରେ ପୁଣି ଥରେ।",
      tips: {
        1: "ଉପର ଡାହାଣ: ବାହାର, ଭିତର ଓ ଚୋବାଇବା ପୃଷ୍ଠ। ଛୋଟ circles ରେ, bristles କୁ ମାଢ଼ି ଆଡ଼କୁ 45° ରେ ଧରନ୍ତୁ।",
        2: "ଉପର ବାମ: ଶେଷ molar ର ପଛପଟ ପର୍ଯ୍ୟନ୍ତ ପହଞ୍ଚନ୍ତୁ।",
        3: "ତଳ ବାମ: Brush କୁ gum line ଆଡ଼କୁ ଢଳାନ୍ତୁ — ଧୀରେ, ଜୋରରେ ଘଷନ୍ତୁ ନାହିଁ।",
        4: "ତଳ ଡାହାଣ: ସାମ୍ନା ଦାନ୍ତର ଭିତର ପଟ ସଫା କରି ଶେଷ କରନ୍ତୁ।"
      }
    },
    shadeShift: ui.en.shadeShift,
    shadeBest: ui.en.shadeBest,
    shadeAria: ui.en.shadeAria,
    concerns: { checkup: "Check-up", pain: "ଦାନ୍ତ ଯନ୍ତ୍ରଣା", cleaning: "Cleaning", braces: "Braces / aligners", implant: "Implant", whitening: "Whitening", kids: "ପିଲାଙ୍କ ପାଇଁ", other: "ଅନ୍ୟ" },
    pillText: ui.en.pillText,
    mapNote: ui.en.mapNote,
    toast: {
      phone: "ଦୟାକରି ସଠିକ୍ <b>10-digit mobile number</b> ଦିଅନ୍ତୁ।",
      day: "ଦୟାକରି visit ପାଇଁ <b>ଗୋଟିଏ ଦିନ</b> ବାଛନ୍ତୁ।",
      opening: "<b>WhatsApp ଖୋଲୁଛି…</b> କେବଳ send ଦବାନ୍ତୁ, ଆମେ ସମୟ confirm କରିବୁ।",
      demo: ui.en.toast.demo
    },
    msg: {
      hello: "ନମସ୍କାର! TARUN'S Dental Clinic, Fandichaka ରେ ମୁଁ ଏକ visit book କରିବାକୁ ଚାହେଁ।",
      name: "Name", mobile: "Mobile", concern: "Concern", tooth: "tooth", preferred: "Preferred", note: "Note"
    }
  });

  window.TDC_I18N = { page: page, ui: ui };
})();
