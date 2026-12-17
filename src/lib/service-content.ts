// SEO: hizmet sayfalarının özgün içerik bölümleri, SSS (FAQPage şeması) ve ilgili rehber linkleri (ALCEIX)
// Fiyat, süre garantisi ya da kurum adına kesin hüküm yazılmaz; kurum şartları başvuru yapılan yerden teyit edilmelidir.

export type ServiceContent = {
  intro: string[];
  docsTitle: string;
  docs: string[];
  steps: { title: string; text: string }[];
  faqs: { q: string; a: string }[];
  related: { label: string; href: string }[];
};

const BLOG = (slug: string) => `/haberler/${slug}`;

export const serviceContent: Record<string, ServiceContent> = {
  'pasaport-tercumesi': {
    intro: [
      'Pasaport tercümesi; ikamet izni, evlilik, tapu, banka, noter ve vize işlemlerinde yabancı uyruklu kişilerin kimlik bilgilerinin Türkçe (ya da Türk vatandaşları için yabancı dilde) resmî olarak belgelenmesi için hazırlanır. Pasaportun kimlik sayfası, ad-soyad yazımı, doğum tarihi ve belge numarası eksiksiz ve kaynak belgeyle birebir uyumlu çevrilir.',
      'İstanbul\'da yeminli tercüman kaşesiyle hazırlanan pasaport tercümesi, işlemin türüne göre noter onayına da sunulabilir. Hangi kurumun yeminli tercüme, hangisinin noter onaylı tercüme istediğini başvurudan önce kontrol etmek, işlemin tekrar edilmesini önler.',
    ],
    docsTitle: 'Pasaport tercümesinin istendiği başlıca işlemler',
    docs: ['İkamet izni ve aile ikamet başvuruları', 'Evlilik başvurusu ve evlenme ehliyeti dosyası', 'Tapu satış ve devir işlemleri', 'Banka hesabı açılışı ve vergi numarası', 'Noterde vekaletname ve satış işlemleri', 'Vize ve konsolosluk dosyaları'],
    steps: [
      { title: 'Belgeyi gönderin', text: 'Pasaportun kimlik sayfasının net fotoğrafını ya da taramasını WhatsApp veya e-posta ile iletin.' },
      { title: 'İşlemi belirtin', text: 'Belgeyi hangi kurumda kullanacağınızı yazın; yeminli mi noter onaylı mı gerektiği buna göre planlanır.' },
      { title: 'Yazım kontrolü', text: 'Ad-soyad yazımı diğer belgelerinizle (diploma, nüfus kaydı) karşılaştırılarak tutarlı hale getirilir.' },
      { title: 'Teslim', text: 'Kaşeli tercüme dijital olarak paylaşılır; noter onayı gerekiyorsa süreç birlikte planlanır.' },
    ],
    faqs: [
      { q: 'Pasaportun hangi sayfaları tercüme edilir?', a: 'Genellikle kimlik bilgilerinin bulunduğu sayfa çevrilir. Kurum vize, giriş-çıkış ya da ek sayfaları da istiyorsa bu sayfalar da tercümeye eklenir.' },
      { q: 'Pasaport tercümesi için noter onayı gerekir mi?', a: 'İşleme göre değişir. Tapu, noter ve bazı resmî başvurularda noter onaylı tercüme istenebilir; başvuru yapacağınız kurumdan teyit etmeniz önerilir.' },
      { q: 'Belgeyi yüz yüze getirmem gerekir mi?', a: 'Yeminli tercüme için net bir tarama ya da fotoğraf çoğu durumda yeterlidir. Noter onayı aşamasında asıl belge gerekebilir.' },
      { q: 'İsim yazımı farklı belgelerde farklıysa ne olur?', a: 'Tercümede pasaporttaki yazım esas alınır ve tutarsızlık varsa size bildirilir; böylece başvuruda isim uyuşmazlığı yaşanmaz.' },
    ],
    related: [
      { label: 'Pasaport tercümesi ne zaman gerekir?', href: BLOG('pasaport-tercumesi-ne-zaman-gerekir') },
      { label: 'İkamet izni tercüme rehberi', href: BLOG('ikamet-izni-tercume-rehberi-belgeler-apostil-ve-noter') },
      { label: 'Noter onaylı tercüme İstanbul', href: BLOG('noter-onayli-tercume-istanbul-surec-belgeler-ve-ucret') },
    ],
  },
  'yeminli-tercume': {
    intro: [
      'Yeminli tercüme, noterde yemin zaptı bulunan bir tercümanın çevirdiği ve kaşe-imzasıyla sorumluluğunu üstlendiği resmî tercümedir. İstanbul\'da resmî kurumlara, mahkemelere, üniversitelere ve konsolosluklara sunulacak belgelerin büyük bölümü yeminli tercüme olarak istenir.',
      'BEYVIP Translation Office, belgeleri WhatsApp ve e-posta ile alarak İstanbul içinden ve şehir dışından gelen yeminli tercüme taleplerini online süreçle yürütür. Belge türü, hedef dil ve kullanılacak kurum baştan netleştirilir; böylece tercüme doğru formatta ve gerekli onay adımlarıyla hazırlanır.',
    ],
    docsTitle: 'Yeminli tercümesi sık istenen belgeler',
    docs: ['Diploma, transkript ve öğrenci belgesi', 'Nüfus kayıt örneği, doğum ve evlilik belgeleri', 'Sabıka kaydı ve adli sicil belgesi', 'Vekaletname, sözleşme ve mahkeme kararları', 'Banka dökümü ve maaş belgeleri', 'Sağlık raporu ve tıbbi belgeler'],
    steps: [
      { title: 'Belge ve dil', text: 'Belgeyi ve hangi dile çevrileceğini iletin.' },
      { title: 'Kurum bilgisi', text: 'Belgenin sunulacağı kurumu yazın; noter onayı ya da apostil gerekip gerekmediği değerlendirilir.' },
      { title: 'Tercüme ve kontrol', text: 'Yeminli tercüman çeviriyi yapar, isim, tarih ve numaralar kaynak belgeyle karşılaştırılır.' },
      { title: 'Kaşeli teslim', text: 'Kaşe ve imzalı tercüme paylaşılır; gerekiyorsa noter süreci planlanır.' },
    ],
    faqs: [
      { q: 'Yeminli tercüme ile noter onaylı tercüme farkı nedir?', a: 'Yeminli tercümede çeviriyi yeminli tercüman onaylar. Noter onaylı tercümede ise bu yeminli tercüme ayrıca notere onaylatılır. Hangisinin gerektiğini belgeyi isteyen kurum belirler.' },
      { q: 'Yeminli tercüme online yapılabilir mi?', a: 'Evet. Belgeler dijital olarak gönderilebilir ve kaşeli tercüme dijital olarak teslim edilebilir. Basılı ya da noter onaylı nüsha gerekiyorsa teslim şekli ayrıca planlanır.' },
      { q: 'Ücret nasıl belirlenir?', a: 'Dil çifti, sayfa ve kelime yoğunluğu, teslim süresi ve noter onayı ihtiyacı ücreti etkiler. Net bilgi için belgeyi göndermeniz yeterlidir.' },
      { q: 'Hangi dillerde yeminli tercüme yapılıyor?', a: 'İngilizce, Arapça, Farsça, Fransızca ve Rusça başta olmak üzere farklı dillerde destek verilir; dil seçeneğini belgeyle birlikte sorabilirsiniz.' },
    ],
    related: [
      { label: 'Yeminli tercüme İstanbul: süreç ve online teslim', href: BLOG('yeminli-tercume-istanbul-surec-onay-ve-online-teslim') },
      { label: 'Online yeminli tercüme adım adım', href: BLOG('online-yeminli-tercume-adim-adim-surec-ve-belgeler') },
      { label: 'Yeminli tercüme nedir?', href: BLOG('yeminli-tercume-nedir-resmi-belgelerde-profesyonel-ceviri-hizmetinin-onemi') },
    ],
  },
  'noter-onayli-tercume': {
    intro: [
      'Noter onaylı tercüme, yeminli tercümanın hazırladığı çevirinin notere onaylatılmasıyla resmî geçerlilik kazanan tercümedir. Noter, tercümanın imzasını ve yemin kaydını doğrular; çevirinin içeriğini değil tercümanın kimliğini onaylar.',
      'Yurt dışında kullanılacak belgelerde noter onayından sonra çoğu zaman apostil şerhi ya da konsolosluk onayı da gerekir. Bu yüzden sıralama (önce apostil mi, önce tercüme mi) belgenin kullanılacağı ülkeye göre baştan planlanmalıdır.',
    ],
    docsTitle: 'Noter onayı sık istenen belgeler',
    docs: ['Vekaletname ve muvafakatname', 'Diploma ve transkript (denklik ve yurt dışı başvuru)', 'Doğum, evlilik ve nüfus kayıt belgeleri', 'Şirket evrakları, imza sirküleri, faaliyet belgesi', 'Sabıka kaydı ve adli sicil belgesi', 'Pasaport ve kimlik tercümeleri'],
    steps: [
      { title: 'Belge ve ülke', text: 'Belgeyi ve kullanılacağı ülkeyi/kurumu iletin.' },
      { title: 'Sıralama planı', text: 'Apostil, yeminli tercüme ve noter onayının hangi sırayla yapılacağı belirlenir.' },
      { title: 'Yeminli tercüme', text: 'Çeviri yeminli tercüman tarafından hazırlanır ve kontrol edilir.' },
      { title: 'Noter onayı', text: 'Tercüme notere sunulur; teslim şekli ve süre birlikte planlanır.' },
    ],
    faqs: [
      { q: 'Noter onaylı tercüme ne kadar sürer?', a: 'Belge uzunluğu, dil ve noterin yoğunluğuna göre değişir. Belgeyi gönderdiğinizde size gerçekçi bir süre bilgisi verilir.' },
      { q: 'Noter onayı için asıl belge gerekir mi?', a: 'Bazı işlemlerde noter, asıl belgeyi ya da onaylı suretini görmek isteyebilir. Belgenizin türüne göre yönlendirme yapılır.' },
      { q: 'Noter onaylı tercüme yurt dışında geçerli mi?', a: 'Çoğu ülke için ek olarak apostil şerhi gerekir; Lahey Sözleşmesi\'ne taraf olmayan ülkelerde ise konsolosluk onayı istenir.' },
      { q: 'Noter onaylı tercümenin ücreti neye göre değişir?', a: 'Tercüme ücreti ile noter harç ve masrafları ayrı kalemlerdir. Belge sayısı ve sayfa yoğunluğu toplamı belirler.' },
    ],
    related: [
      { label: 'Noter onaylı tercüme İstanbul rehberi', href: BLOG('noter-onayli-tercume-istanbul-surec-belgeler-ve-ucret') },
      { label: 'Noter onaylı tercüme için belge hazırlığı', href: BLOG('noter-onayli-tercume-icin-belge-hazirligi') },
      { label: 'Vekaletname tercümesi', href: BLOG('vekaletname-tercumesi-yeminli-noter-ve-apostil') },
    ],
  },
  'diploma-transkript-tercumesi': {
    intro: [
      'Diploma ve transkript tercümesi; yurt dışında yüksek lisans, iş başvurusu, mesleki tanınma ve Türkiye\'de denklik işlemleri için hazırlanır. Ders adları, not sistemi, kredi ve mezuniyet bilgileri akademik terminolojiye uygun ve kaynak belgeyle birebir uyumlu çevrilir.',
      'Yurt dışında kullanılacak diplomalarda çoğu zaman önce apostil, ardından yeminli ve noter onaylı tercüme gerekir. Üniversitenin ya da kurumun istediği sıralamayı baştan netleştirmek zaman kaybını önler.',
    ],
    docsTitle: 'Akademik belgelerde sık istenenler',
    docs: ['Lisans, yüksek lisans ve lise diplomaları', 'Transkript ve not dökümü', 'Öğrenci belgesi ve mezuniyet belgesi', 'Diploma eki (Diploma Supplement)', 'Ders içerikleri ve müfredat belgeleri', 'Denklik başvurusu için ek belgeler'],
    steps: [
      { title: 'Belgeleri gönderin', text: 'Diploma ve transkriptin tüm sayfalarını eksiksiz iletin.' },
      { title: 'Başvuru amacı', text: 'Üniversite, iş ya da denklik başvurusu olduğunu ve ülkeyi belirtin.' },
      { title: 'Akademik tercüme', text: 'Ders adları ve not sistemi tutarlı bir terminolojiyle çevrilir.' },
      { title: 'Onay ve teslim', text: 'Gerekli noter/apostil adımları planlanır, tercüme teslim edilir.' },
    ],
    faqs: [
      { q: 'Diploma tercümesi için apostil gerekir mi?', a: 'Belgenin kullanılacağı ülke Lahey Apostil Sözleşmesi\'ne tarafsa çoğunlukla apostil istenir. Başvurduğunuz kurumun şartlarını kontrol etmeniz önerilir.' },
      { q: 'Transkriptte ders adları nasıl çevrilir?', a: 'Ders adları anlam bütünlüğü korunarak akademik karşılıklarıyla çevrilir; tüm belgelerde aynı terminoloji kullanılır.' },
      { q: 'İsim yazımı pasaportla aynı olmalı mı?', a: 'Evet. Başvurularda sorun yaşanmaması için diploma tercümesindeki isim yazımı pasaportunuzla aynı olmalıdır.' },
      { q: 'Diploma ve transkript birlikte mi çevrilmeli?', a: 'Başvuruların çoğunda ikisi birlikte istenir; aynı tercümanın hazırlaması terminoloji tutarlılığını kolaylaştırır.' },
    ],
    related: [
      { label: 'Diploma tercümesi rehberi', href: BLOG('diploma-tercumesi-yeminli-noter-onayli-ve-apostil-rehberi') },
      { label: 'Transkript tercümesi', href: BLOG('transkript-tercumesi-yurt-disi-basvuru-rehberi') },
      { label: 'Yüksek lisans için hangi belgeler çevrilmeli?', href: BLOG('yurt-disi-yuksek-lisans-basvurusunda-hangi-ogrenci-belgeleri-cevrilmelidir') },
    ],
  },
  'vize-evraklari-tercumesi': {
    intro: [
      'Vize evrakları tercümesi; turistik, öğrenci, çalışma ve aile birleşimi vizelerinde konsolosluğun ya da aracı kurumun istediği belgelerin hedef dile çevrilmesidir. Her ülkenin belge listesi ve tercüme şartı farklıdır; bazıları yeminli tercüme, bazıları noter onayı ya da apostil ister.',
      'Dosyadaki tüm belgelerde isim, tarih ve kimlik numarası yazımının tutarlı olması başvurunun sorunsuz ilerlemesi için önemlidir. BEYVIP, vize dosyasındaki belgeleri tek seferde ele alarak tutarlılığı korur.',
    ],
    docsTitle: 'Vize dosyasında sık çevrilen belgeler',
    docs: ['Nüfus kayıt örneği ve doğum belgesi', 'Banka hesap dökümü ve maaş bordrosu', 'SGK hizmet dökümü ve işveren yazısı', 'Tapu, araç ruhsatı gibi mal varlığı belgeleri', 'Öğrenci belgesi, diploma ve kabul mektubu', 'Sabıka kaydı ve evlilik belgesi'],
    steps: [
      { title: 'Ülke ve vize türü', text: 'Başvuracağınız ülkeyi ve vize türünü belirtin.' },
      { title: 'Belge listesi', text: 'Konsolosluğun listesine göre çevrilecek belgeler netleştirilir.' },
      { title: 'Tutarlı tercüme', text: 'Tüm belgeler aynı isim ve tarih yazımıyla çevrilir.' },
      { title: 'Teslim', text: 'Dosya randevu tarihinize göre planlanarak teslim edilir.' },
    ],
    faqs: [
      { q: 'Vize için tüm belgeleri çevirmek gerekir mi?', a: 'Hayır. Konsolosluğun istediği belgeler ve diller esas alınır. Bazı ülkeler İngilizce belgeleri çevirisiz kabul edebilir.' },
      { q: 'Vize evrakı tercümesinde noter onayı gerekir mi?', a: 'Ülkeye göre değişir. Birçok konsolosluk yeminli tercümeyi yeterli görürken bazıları noter onayı isteyebilir.' },
      { q: 'Randevum yakın, hızlı tercüme mümkün mü?', a: 'Belge sayısı ve dile göre hızlandırılmış teslim planlanabilir. Randevu tarihinizi belgelerle birlikte paylaşmanız yeterlidir.' },
      { q: 'Banka dökümünün tüm sayfaları mı çevrilir?', a: 'Konsolosluk genellikle belirli bir dönemin dökümünü ister; çevrilecek sayfa aralığı bu şarta göre belirlenir.' },
    ],
    related: [
      { label: 'Vize evrakları tercümesi: belge listesi', href: BLOG('vize-evraklari-tercumesi-belge-listesi-ve-surec-rehberi') },
      { label: 'Vize evrakı tercümesinde sık yapılan hatalar', href: BLOG('vize-evraklari-tercumesinde-sik-yapilan-hatalar') },
      { label: 'Sabıka kaydı tercümesi', href: BLOG('sabika-kaydi-tercumesi-vize-ve-yurt-disi-rehberi') },
    ],
  },
  'hukuki-tercume': {
    intro: [
      'Hukuki tercüme; sözleşme, vekaletname, mahkeme kararı, dava dilekçesi ve şirket evraklarının hukuki anlamı korunarak hedef dile çevrilmesidir. Bu belgelerde tek bir terimin yanlış seçilmesi hak kaybına ya da işlemin reddine yol açabileceği için terminoloji dikkati esastır.',
      'Mahkemeye, notere ya da yurt dışındaki bir kuruma sunulacak hukuki belgelerde yeminli tercüme, noter onayı ve gerekiyorsa apostil adımları belgenin kullanım yerine göre planlanır.',
    ],
    docsTitle: 'Hukuki tercümede sık gelen belgeler',
    docs: ['Sözleşmeler ve protokoller', 'Vekaletname ve muvafakatname', 'Mahkeme kararları ve boşanma kararları', 'Ticaret sicil gazetesi, imza sirküleri', 'Şirket ana sözleşmesi ve faaliyet belgesi', 'Veraset ilamı ve mirasla ilgili belgeler'],
    steps: [
      { title: 'Belge ve amaç', text: 'Belgeyi ve nerede kullanılacağını iletin.' },
      { title: 'Terminoloji', text: 'Belgenin hukuk sistemi ve hedef ülkeye uygun karşılıklar belirlenir.' },
      { title: 'Tercüme ve kontrol', text: 'Taraf adları, tarihler, tutarlar ve madde numaraları kaynakla karşılaştırılır.' },
      { title: 'Onay adımları', text: 'Noter onayı ve apostil ihtiyacına göre teslim planlanır.' },
    ],
    faqs: [
      { q: 'Mahkeme kararı tercümesinde nelere dikkat edilir?', a: 'Kararın kesinleşme şerhi, taraf bilgileri ve hüküm kısmı eksiksiz çevrilmelidir. Tanıma-tenfiz davalarında apostil ve yeminli tercüme birlikte istenebilir.' },
      { q: 'Sözleşme tercümesi gizli tutulur mu?', a: 'Gönderdiğiniz belgeler yalnızca tercüme amacıyla kullanılır ve üçüncü kişilerle paylaşılmaz.' },
      { q: 'Şirket evrakları için noter onayı gerekir mi?', a: 'Yurt dışında şirket kuruluşu, ihale ya da banka işlemlerinde çoğunlukla noter onayı ve apostil istenir.' },
      { q: 'Uzun sözleşmelerde süre nasıl belirlenir?', a: 'Sayfa sayısı ve metnin teknik yoğunluğuna göre süre belirlenir; belgeyi gönderdiğinizde size bilgi verilir.' },
    ],
    related: [
      { label: 'Hukuki tercüme: mahkeme kararı ve şirket belgeleri', href: BLOG('hukuki-tercume-mahkeme-karari-ve-sirket-belgeleri-rehberi') },
      { label: 'Hukuki tercüme nedir?', href: BLOG('hukuki-tercume-nedir-sozlesme-ve-mahkeme-belgelerinde-dikkat-edilmesi-gerekenler') },
      { label: 'Vekaletname tercümesi', href: BLOG('vekaletname-tercumesi-yeminli-noter-ve-apostil') },
    ],
  },
  'apostil-tercume': {
    intro: [
      'Apostil tercüme; Lahey Apostil Sözleşmesi\'ne taraf ülkelerde kullanılacak resmî belgelerin apostil şerhiyle birlikte yeminli olarak çevrilmesidir. Apostil, belgedeki imza ve mührün resmî olduğunu doğrular; içeriğin anlaşılması için ise yeminli tercüme gerekir.',
      'En sık yapılan hata sıralamadır: bazı belgelerde önce asıl belgeye apostil alınıp sonra apostil şerhiyle birlikte tercüme yapılır, bazılarında ise tercümenin noter onayına da apostil istenir. Doğru sıra, belgenin kullanılacağı ülke ve kurumun şartına göre belirlenir.',
    ],
    docsTitle: 'Apostil ile birlikte sık çevrilen belgeler',
    docs: ['Diploma, transkript ve öğrenci belgesi', 'Doğum belgesi (Formül A) ve evlilik belgesi (Formül B)', 'Sabıka kaydı ve adli sicil belgesi', 'Vekaletname ve noter belgeleri', 'Mahkeme kararları', 'Şirket evrakları'],
    steps: [
      { title: 'Ülkeyi belirtin', text: 'Belgenin kullanılacağı ülke apostil mi konsolosluk onayı mı gerektiğini belirler.' },
      { title: 'Sıralama', text: 'Apostil, yeminli tercüme ve noter onayının sırası planlanır.' },
      { title: 'Apostil şerhiyle tercüme', text: 'Belge ve apostil şerhi birlikte yeminli olarak çevrilir.' },
      { title: 'Teslim', text: 'Gerekli onaylar tamamlanınca tercüme teslim edilir.' },
    ],
    faqs: [
      { q: 'Apostil nereden alınır?', a: 'Türkiye\'de idari belgeler için valilik ve kaymakamlıklar, adli belgeler için ise adliyeler apostil şerhi verir. Belgenin türüne göre doğru yere yönlendirme yapılır.' },
      { q: 'Apostil şerhi de tercüme edilir mi?', a: 'Evet. Yurt dışından gelen apostilli belgelerde apostil şerhi de belgenin parçası olarak tercüme edilir.' },
      { q: 'Apostil her ülkede geçerli mi?', a: 'Hayır. Yalnızca Lahey Apostil Sözleşmesi\'ne taraf ülkelerde geçerlidir; diğer ülkeler için konsolosluk onayı gerekir.' },
      { q: 'Önce apostil mi, önce tercüme mi?', a: 'Belgeye ve ülkeye göre değişir. Başvuru yapacağınız kurumun şartı esas alınarak sıralama baştan planlanır.' },
    ],
    related: [
      { label: 'Apostil tercüme: sıralama ve belgeler', href: BLOG('apostil-tercume-siralama-belgeler-ve-surec-rehberi') },
      { label: 'Doğum belgesi tercümesi (Formül A)', href: BLOG('dogum-belgesi-tercumesi-formul-a-noter-ve-apostil') },
      { label: 'Evlilik cüzdanı tercümesi (Formül B)', href: BLOG('evlilik-cuzdani-tercumesi-yeminli-noter-ve-formul-b') },
    ],
  },
  'online-yeminli-tercume': {
    intro: [
      'Online yeminli tercüme, belgenizi ofise gelmeden WhatsApp ya da e-posta ile gönderip yeminli tercüman kaşeli çeviriyi dijital olarak teslim aldığınız süreçtir. İstanbul dışında ya da yurt dışında yaşayanlar için zaman kazandırır.',
      'Online süreçte belge net bir tarama ya da fotoğraf olarak alınır, dil ve kullanım amacı netleştirilir, tercüme hazırlanıp kontrol edilir ve kaşeli hali paylaşılır. Noter onayı ya da basılı nüsha gerekiyorsa teslim şekli ayrıca planlanır.',
    ],
    docsTitle: 'Online yeminli tercümeye uygun belgeler',
    docs: ['Pasaport ve kimlik belgeleri', 'Diploma, transkript ve öğrenci belgesi', 'Nüfus kayıt örneği ve e-Devlet belgeleri', 'Banka dökümü ve maaş belgeleri', 'Sağlık raporu ve tıbbi belgeler', 'Vize ve ikamet dosyası evrakları'],
    steps: [
      { title: 'Fotoğraf ya da PDF', text: 'Belgenin tüm sayfalarını okunaklı şekilde gönderin.' },
      { title: 'Dil ve amaç', text: 'Hedef dili ve belgenin hangi kuruma sunulacağını yazın.' },
      { title: 'Tercüme', text: 'Yeminli tercüman belgeyi çevirir ve kaynakla karşılaştırarak kontrol eder.' },
      { title: 'Dijital teslim', text: 'Kaşeli tercüme dijital olarak paylaşılır; gerekiyorsa noter ve basılı teslim planlanır.' },
    ],
    faqs: [
      { q: 'Online yeminli tercüme resmî olarak geçerli mi?', a: 'Yeminli tercümanın kaşe ve imzasını taşıyan tercüme resmîdir. Kurumun basılı nüsha ya da noter onayı isteyip istemediğini kontrol etmeniz önerilir.' },
      { q: 'Belgeyi hangi formatta göndermeliyim?', a: 'PDF tarama en iyisidir; telefon fotoğrafı da tüm köşeleri görünür ve okunaklıysa kullanılabilir.' },
      { q: 'Yurt dışından online tercüme yaptırabilir miyim?', a: 'Evet. Belgelerinizi dijital olarak iletebilirsiniz; Türkiye\'de kullanılacak belgelerde apostil ve noter adımları ayrıca planlanır.' },
      { q: 'Ödeme ve teslim nasıl yapılır?', a: 'Belge incelendikten sonra ücret ve süre bilgisi paylaşılır; onayınızın ardından tercüme hazırlanır ve dijital olarak teslim edilir.' },
    ],
    related: [
      { label: 'Online yeminli tercüme adım adım', href: BLOG('online-yeminli-tercume-adim-adim-surec-ve-belgeler') },
      { label: 'Yeminli tercüme İstanbul', href: BLOG('yeminli-tercume-istanbul-surec-onay-ve-online-teslim') },
      { label: 'Ehliyet tercümesi', href: BLOG('ehliyet-tercumesi-yabanci-ehliyetle-turkiyede-arac-kullanma') },
    ],
  },
};
