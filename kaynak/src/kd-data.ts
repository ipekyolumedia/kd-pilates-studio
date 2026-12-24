export const PHONE = "905079018820";
export const PHONE_LABEL = "0507 901 88 20";
export const INSTAGRAM = "https://www.instagram.com/kdpilatesstudio/";
export const MAPS = "https://www.google.com/maps?cid=12145340907768759125";
export const DIRECTIONS =
  "https://www.google.com/maps/dir/?api=1&destination=39.9710195%2C32.658759";
export const MAP_EMBED =
  "https://www.google.com/maps?q=39.9710195,32.658759&z=16&hl=tr&output=embed";
export const ADDRESS = "Şehit Osman Avcı Mah. Kaplan Cd. 3J, 06820 Etimesgut / Ankara";

/** Yeni yıl kampanyası bu tarihten sonra sitede kendiliğinden gizlenir. */
export const CAMPAIGN_END = "2027-01-01T00:00:00+03:00";

export const wa = (text: string) => `https://wa.me/${PHONE}?text=${encodeURIComponent(text)}`;

export type Service = {
  id: string;
  name: string;
  short: string;
  image: string;
  alt: string;
  lead: string;
  details: { title: string; text: string }[];
};

export const SERVICES: Service[] = [
  {
    id: "grup",
    name: "Grup reformer",
    short: "En fazla 4 kişiyle, hocanın gözü hep üzerinde.",
    image: "assets/s-grup.webp",
    alt: "Reformer üzerinde yana esneme yapan grup dersi katılımcıları",
    lead: "Dört kişilik küçük gruplarda reformer dersi. Birlikte çalışmanın motivasyonu var, kalabalık yok.",
    details: [
      {
        title: "Ders nasıl geçiyor?",
        text: "Isınmayla başlar, reformer üzerinde bacak, karın, sırt ve kol çalışmalarıyla sürer, esnemeyle biter. Yayların direnci herkesin seviyesine göre ayrı ayarlanır.",
      },
      {
        title: "Kimler için uygun?",
        text: "Hiç pilates yapmamış olanlar da düzenli devam edenler de katılabilir. İlk mesajında seviyeni yazman, sana uygun grubu bulmamızı kolaylaştırır.",
      },
      {
        title: "Neye odaklanıyoruz?",
        text: "Merkez bölgeyi güçlendirmeye, duruşa, esnekliğe ve kontrollü harekete. Her derste farklı bir bölge öne çıkar.",
      },
    ],
  },
  {
    id: "ozel",
    name: "Kişiye özel reformer",
    short: "Program sana göre, tempo sana göre.",
    image: "assets/s-ozel.webp",
    alt: "Pilates ekipmanında askılarla ileri seviye bir duruş",
    lead: "Hocayla birebir çalışırsın. Hareketler, tempo ve hedef tamamen sana göre planlanır.",
    details: [
      {
        title: "Ders nasıl geçiyor?",
        text: "Önce hedefini, alışkanlıklarını ve varsa hassasiyetlerini konuşuruz. Sonra program sana göre kurulur ve ilerledikçe güncellenir.",
      },
      {
        title: "Kimler için uygun?",
        text: "Birebir ilgi isteyenler, belirli bir hedefi olanlar ve günü saati değişken olanlar için iyi bir seçenek.",
      },
      {
        title: "Bilmen gerekenler",
        text: "Bir rahatsızlığın, yeni geçirdiğin bir operasyon ya da hamilelik varsa önce doktorunun onayını al ve mesajında bize belirt.",
      },
    ],
  },
  {
    id: "mat",
    name: "Mat pilates",
    short: "Kendi vücut ağırlığınla güç ve esneklik.",
    image: "assets/s-mat.webp",
    alt: "Stüdyoda öne esneme yapan iki katılımcı",
    lead: "Makine yok, yaylar yok. Nefesin, dengen ve kendi vücut ağırlığınla çalışırsın.",
    details: [
      {
        title: "Ders nasıl geçiyor?",
        text: "Nefes ve merkez çalışmasıyla başlar, mat üzerinde akışlı bir seriyle devam eder. Hareketlerin kolay ve zor halleri birlikte gösterilir.",
      },
      {
        title: "Kimler için uygun?",
        text: "Pilatesin temelini öğrenmek isteyenlere ve reformer derslerini desteklemek isteyenlere uygundur.",
      },
      {
        title: "Neye odaklanıyoruz?",
        text: "Karın ve sırt kaslarına, omurga hareketliliğine, dengeye ve doğru nefese.",
      },
    ],
  },
  {
    id: "online",
    name: "Online pilates",
    short: "Stüdyoya gelemediğin gün ders sana gelir.",
    image: "assets/s-online.webp",
    alt: "Reformer yanında elinde çay bardağı tutan bir üye",
    lead: "Görüntülü ders. Başka şehirde de olsan evinden Kardelen Hoca ile çalışırsın.",
    details: [
      {
        title: "Ders nasıl geçiyor?",
        text: "Görüntülü görüşmeyle bağlanırsın. Hoca hareketi gösterir, seni izler ve duruşunu anında düzeltir.",
      },
      {
        title: "Neye ihtiyacın var?",
        text: "Bir mat, iki adım açabileceğin bir alan ve internet bağlantısı yeterli.",
      },
      {
        title: "Kimler için uygun?",
        text: "Yoğun çalışanlar, şehir dışında yaşayanlar ve evde düzen kurmak isteyenler için.",
      },
    ],
  },
];

export const GALLERY = [
  { src: "assets/g1.webp", w: 1300, h: 1300, alt: "Akşam ışığında yan yana üç reformer" },
  { src: "assets/g2.webp", w: 1000, h: 1333, alt: "Reformer üzerinde yana esneyen grup" },
  { src: "assets/g3.webp", w: 1300, h: 1300, alt: "Kule ekipmanlı reformerlar ve ayna" },
  { src: "assets/g4.webp", w: 1100, h: 1100, alt: "Bordo vazolar, ayna ve kahve köşesi" },
  { src: "assets/g5.webp", w: 1000, h: 1333, alt: "Reformer üzerinde öne esneme" },
  { src: "assets/g6.webp", w: 1200, h: 1200, alt: "Reformer üzerinde kırmızı pilates topu" },
  { src: "assets/g7.webp", w: 1100, h: 1100, alt: "Yeni yıl için süslenmiş stüdyo aynası" },
];

export const REVIEWS = [
  {
    name: "Göknur Koç",
    text: "Kardelen hocamızın derslerdeki ilgisi enerjisi derse katılım isteğinizi bile arttırıyor.☺️ Stüdyodaki imkanlar ve reformerlar açısından da öne çıkıyor. Derslerdeki hareketlerin çeşitliliğine Kardelen hocamızın bilgi birikimi de eklenince profesyonel bir pilates dersi deneyimi oluyor. Herkese kesinlikle tavsiye ediyorum💖",
  },
  {
    name: "evren arıkan",
    text: "Kardelen hocam la 5 senedir pilates yapıyorum , daha önce farklı hocalarla başlayıp sonrasında kesişti yolumuz. İşini severek yaptığını, enerjisinin güzelliğini size her şekilde hissettiriyor. Hareketleri değiştirip geliştirerek ilerlememizi sağlıyor , özverisini hissettiriyor, sayesinde hiç bırakmadım pilatesi.",
  },
  {
    name: "Selin Yurdagül",
    text: "Pilates derslerinden çok memnunum. Hocamızın ilgisi, güler yüzü ve her hareketi özenle anlatması sayesinde dersler çok keyifli ve verimli geçiyor.Gönül rahatlığıyla tavsiye ederim. 🌸",
  },
  {
    name: "Tülin Tan",
    text: "İyi ki yollarımız kesişmiş! ☺️ Sanırım 3 yıl oldu. Esnekliğimden vücudumdaki değişime kadar her şeyde emeği çok büyük. Gerçekten hem fiziksel hem de ruhsal olarak fayda görmek istiyorsanız Kardelen Hoca’ya mutlaka gelin. Disiplini ve bilgisiyle farkını hemen anlıyorsunuz; bir kez başlayınca bırakamıyorsunuz. Tatlılığı, güler yüzü ve enerjisi de bonusumuz! 😊😍",
  },
  {
    name: "Beyzanur Özbek",
    text: "Kardelen hocamızın derslerinden çok memnunum. Derslerde ilgili olması,her hareketi özenle anlatması ,herkesle tek tek ilgilenmesinden dolayı çok verim alıyorum herkese öneririm.",
  },
  {
    name: "Özgecan Ağbaba",
    text: "Yolculuğumuzun 3.yılındayız. Pilatesi bırakmama, bırakamama sebebim Kardelen hoca diyebilirim çok net. Kendisi nerede biz orada :) ders konusunda oldukça disiplinli, üyesini tanıyan, destekleyen, esneklik konusunda sınır tanımayan bilinçli bir eğitimci. Kendinizi iyi hissetmek istiyorsanız mutlaka uğrayın:) canısım hocam 🧿 🌺",
  },
  {
    name: "Selin Büşra Bayrak",
    text: "Senelerdir kardelen hocamla plates yapıyorum. İnanılmaz faydasını gördüm sadece esnemek değil aynı zamanda sıkılaşıp vücudu toparlama odaklı çalışma yaptırıyor. Saatin nasıl geçtiğini anlamıyoruz çok keyifli geçiyor. Herkese öneriyorum💕💕",
  },
  {
    name: "Zuzy Zuzy",
    text: "Kendisinden tam 3 yıldır ders alıyorum ve gönül rahatlığıyla söyleyebilirim ki işini bu kadar severek, özveriyle ve profesyonellikle yapan bir eğitmen bulmak gerçekten çok zor. 🌸 Hem alanında son derece bilgili hem disiplinli hem de enerjisiyle dersleri keyifli hâle getiren, sıcacık bir insan. Her hareketin nedenini bilen, sizi doğru yönlendiren ve gelişiminizi gerçekten önemseyen harika bir hoca. En güzel yanı ise kendisinden bir kez ders almaya başladığınızda Pilates’i bırakmak istemiyorsunuz; hatta başka bir hocayla ders yapmayı düşünemiyorsunuz. 😊 Üç yıldır aynı istek ve heyecanla devam etmemin en büyük sebebi kendisi. İyi ki yollarımız kesişmiş. Herkese gönülden tavsiye ediyorum! ❤️",
  },
  {
    name: "ayşegül maşacı",
    text: "bir kere Kardelen hocayla pilates yaparsanız artık başka hocayla pilates yapamazsınız ❤️ tane tane anlatımı, her ders farklı bölgenizi çalıştırması, tatlılığı güzelliği 🍀 Daha ne olsun, mutlaka deneyimlemelisiniz 👌",
  },
  {
    name: "Sena Akargol",
    text: "İşini severek yapan her derste enerjisini ve sevgisini hissettiren ilgili ve profesyonelliğiyle işini harika yapan bir eğitmen. Her ders severek ve motive olarak katılıyorum. İyi ki yollarımız kesişmiş..",
  },
  {
    name: "Cemrenur Koç",
    text: "Kardelen hocanın ilgisini görünce başka bir pilates hocasını beğenmeyeceğinize eminim iyi ki yolllarımız kesişmiş",
  },
];

export const ABOUT: { title: string; items: { q: string; a: string }[] }[] = [
  {
    title: "Kardelen Hoca",
    items: [
      {
        q: "Eğitimi",
        a: "Kardelen Dönmez Öz, Gazi Üniversitesi Spor Bilimleri Fakültesi çıkışlı ve Türkiye Cimnastik Federasyonu (TCF) belgeli pilates eğitmeni.",
      },
      {
        q: "Üyeleriyle ilişkisi",
        a: "Yorum yazan üyelerinden biri 5 yıldır, birkaçı 3 yıldır onunla çalışıyor. En çok tek tek ilgilenmesinden ve hareketleri tane tane anlatmasından söz ediyorlar.",
      },
    ],
  },
  {
    title: "Stüdyo",
    items: [
      {
        q: "Ekipman",
        a: "Ahşap gövdeli reformerlar, kule ve askı ekipmanları, box ve pilates topu.",
      },
      {
        q: "Ortam",
        a: "Kadınlara özel, gün ışığı alan küçük bir stüdyo. Gruplar en fazla 4 kişi olduğu için sakin ve rahat.",
      },
    ],
  },
  {
    title: "Merak edilenler",
    items: [
      {
        q: "Hiç pilates yapmadım, gelebilir miyim?",
        a: "Elbette. Mesajında ilk kez geleceğini yaz, sana uygun dersi birlikte seçelim.",
      },
      {
        q: "Derse ne ile gelmeliyim?",
        a: "Rahat hareket ettiğin kıyafetler ve kaydırmaz tabanlı çorap yeterli. Yanına su almayı unutma.",
      },
      {
        q: "Hangi günler ders var?",
        a: "Haftanın 7 günü ders imkânı var. Dersler randevuyla yapılıyor, boş saatleri WhatsApp’tan öğrenebilirsin.",
      },
      {
        q: "Ücretler ne kadar?",
        a: "Güncel ücretler için dersini seçip mesajını gönder, sana uygun seçenekleri yazalım.",
      },
    ],
  },
];
