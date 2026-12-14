// Danh mục sản phẩm của HaLo Toys. Ảnh nằm trong public/images.
// Giá tính bằng đồng (VND), số nguyên. Giá bán lấy theo cột GIÁ CK trong file báo giá.
import { asset } from '../lib/asset'

export type Category = 'car' | 'sport' | 'decor'

export const categoryLabels: Record<Category, string> = {
  car: 'CAR',
  sport: 'SPORT',
  decor: 'DECOR',
}

export const categoryLabel = (key: Category) => categoryLabels[key]

const rawCategories: { key: Category; label: string; image: string; blurb: string }[] = [
  { key: 'car', label: 'CAR', image: '/images/f1-001-main.jpg', blurb: 'LEGO xe, siêu xe, xe đua' },
  { key: 'sport', label: 'SPORT', image: '/images/messi-001-main.jpg', blurb: 'Mô hình thể thao, bóng đá' },
  { key: 'decor', label: 'DECOR', image: '/images/up-001-main.jpg', blurb: 'Mô hình trang trí, phim ảnh' },
]

export interface Product {
  slug: string
  name: string
  price: number
  compareAt?: number
  category: Category
  image: string
  images?: string[]
  badge?: 'New' | 'Bestseller' | 'Low stock'
  short: string
  description: string
  details: string[]
  materials: string
  featured?: boolean
}

const rawProducts: Product[] = [
  {
    slug: 'mo-hinh-messi-68102',
    name: 'Mô hình Messi 68102',
    price: 500000,
    category: 'sport',
    image: '/images/messi-001-main.jpg',
    images: ['/images/messi-001-main.jpg', '/images/messi-001-1.jpg', '/images/messi-001-2.jpg', '/images/messi-001-3.jpg', '/images/messi-001-4.jpg', '/images/messi-001-5.jpg'],
    badge: 'Bestseller',
    short: '958 chi tiết · 12+',
    description:
      'Lionel Messi áo số 10 giơ hai tay ăn mừng, dựng từ 958 chi tiết trên bệ cỏ xanh in tên và logo Messi. Phía sau là tấm nền số 10 và quả bóng — lắp xong đặt lên kệ là thành một món trưng bày cho người hâm mộ bóng đá.',
    details: ['Mã Messi-S001 · 958 chi tiết', 'Dành cho 12 tuổi trở lên', 'Kèm bệ trưng bày, nền số 10 và bóng', 'Sách hướng dẫn in màu từng bước'],
    materials: 'Nhựa ABS, chi tiết in sẵn. Trưng nơi khô ráo, tránh ánh nắng trực tiếp để màu không phai.',
    featured: true,
  },
  {
    slug: 'sieu-xe-f1-velocity',
    name: 'Siêu xe F1 Velocity',
    price: 650000,
    category: 'car',
    image: '/images/f1-001-main.jpg',
    images: ['/images/f1-001-main.jpg', '/images/f1-001-1.jpg', '/images/f1-001-2.jpg', '/images/f1-001-3.jpg', '/images/f1-001-4.jpg', '/images/f1-001-5.jpg'],
    badge: 'New',
    short: 'Dài 68 cm · 1:8',
    description:
      'Mô hình F1 đỏ trắng số 24 dài 68 cm, lắp từ cánh gió trước, hệ thống treo, khoang lái tới cụm động cơ phía sau. Bánh xe tháo được bằng dụng cụ đi kèm, nên sau khi lắp xong bạn vẫn mở ra xem được phần cơ khí bên trong.',
    details: ['Mã F1-V001 · dài 68 cm · rộng 28,5 cm · cao 15 cm', 'Bánh xe tháo được, có dụng cụ kèm theo', 'Cánh gió trước/sau và hệ thống treo chi tiết', 'Kèm sách hướng dẫn lắp ghép'],
    materials: 'Nhựa ABS, trục bánh và chi tiết kim loại ở cụm treo. Lau bụi bằng khăn mềm, tránh dung môi.',
    featured: true,
  },
  {
    slug: 'sieu-xe-bugatti-chiron',
    name: 'Siêu xe Bugatti Chiron',
    price: 500000,
    category: 'car',
    image: '/images/sc-001-main.jpg',
    images: ['/images/sc-001-main.jpg', '/images/sc-001-1.jpg', '/images/sc-001-2.jpg', '/images/sc-001-3.jpg', '/images/sc-001-4.jpg'],
    badge: 'New',
    short: '1037 chi tiết · tỉ lệ 1:14',
    description:
      'Bản Bugatti Chiron màu xanh, lắp theo lối kỹ thuật: khoang máy lộ chi tiết, cửa và mui mở lên được, bánh xe quay. Một món trưng bày đẹp cho bàn làm việc.',
    details: ['Mã SC-V001 · 1037 chi tiết · tỉ lệ 1:14', 'Kích thước 33 × 17 × 10 cm', 'Cửa và mui mở được', 'Bánh xe quay, có hệ thống treo'],
    materials: 'Nhựa ABS. Lau bụi bằng khăn mềm, tránh dung môi.',
    featured: true,
  },
  {
    slug: 'sieu-xe-lamborghini-sian',
    name: 'Siêu xe Lamborghini Sián',
    price: 850000,
    category: 'car',
    image: '/images/sc-002-main.jpg',
    images: ['/images/sc-002-main.jpg', '/images/sc-002-1.jpg', '/images/sc-002-2.jpg', '/images/sc-002-3.jpg', '/images/sc-002-4.jpg', '/images/sc-002-5.jpg', '/images/sc-002-6.jpg'],
    badge: 'New',
    short: 'Bản lớn · cửa cắt kéo',
    description:
      'Lamborghini Sián màu xanh lá, bản lớn với cửa cắt kéo mở lên, khoang máy chi tiết và bộ bánh nan hoa màu đồng. Sau khi lắp xong, mở cửa và nắp máy để khoe phần bên trong.',
    details: ['Mã SC-V002', 'Cửa cắt kéo mở được, nắp máy mở được', 'Bánh nan hoa màu đồng', 'Kèm sách hướng dẫn lắp ghép'],
    materials: 'Nhựa ABS và polycarbonate. Lau bằng khăn ẩm, tránh dung môi.',
    featured: true,
  },
  {
    slug: 'sieu-xe-hypercar-den',
    name: 'Siêu xe Hypercar đen',
    price: 550000,
    category: 'car',
    image: '/images/sc-003-main.jpg',
    images: ['/images/sc-003-main.jpg', '/images/sc-003-1.jpg'],
    short: 'Đen nhám · cánh gió lớn',
    description:
      'Mẫu hypercar màu đen với cánh gió sau lớn, hốc gió và ống xả chi tiết. Tông tối, gọn, hợp đặt trên kệ cạnh các mẫu xe sáng màu.',
    details: ['Mã SC-V003', 'Kích thước 36 × 15,8 × 9,5 cm', 'Mở cánh gió và cửa: 31 × 22,9 × 17 cm', 'Bánh xe quay'],
    materials: 'Nhựa ABS. Lau bụi bằng khăn mềm, tránh dung môi.',
  },
  {
    slug: 'sieu-xe-jaguar-e-type',
    name: 'Siêu xe Jaguar E-Type',
    price: 500000,
    category: 'car',
    image: '/images/ca-001-1.jpg',
    images: ['/images/ca-001-1.jpg', '/images/ca-001-2.jpg', '/images/ca-001-3.jpg', '/images/ca-001-4.jpg', '/images/ca-001-5.jpg', '/images/ca-001-6.jpg'],
    badge: 'New',
    short: 'Xanh British Racing Green · mui trần',
    description:
      'Mô hình Jaguar E-Type mui trần màu xanh British Racing Green, dáng xe cổ nước Anh với mũi xe dài, đèn tròn và bánh nan hoa. Cửa và nắp ca-pô mở được để xem khoang máy và nội thất.',
    details: ['Mã CA-001', 'Màu xanh British Racing Green', 'Mui trần, cửa và nắp ca-pô mở được', 'Bánh nan hoa chi tiết'],
    materials: 'Nhựa ABS. Lau bụi bằng khăn mềm, tránh dung môi.' },
  {
    slug: 'xe-dua-mini-msc-001',
    name: 'Xe đua mini MSC-001',
    price: 250000,
    category: 'car',
    image: '/images/msc-001-1.jpg',
    images: ['/images/msc-001-1.jpg', '/images/msc-001-2.jpg', '/images/msc-001-3.jpg'],
    short: '317 chi tiết · dài 18,4 cm',
    description:
      'Bộ xe đua cỡ nhỏ trong hộp, số chi tiết ít nên lắp nhanh trong khoảng một giờ. Món quà nhỏ, dễ thương cho bé mới làm quen với đồ chơi lắp ghép.',
    details: ['Mã MSC-001 · 317 chi tiết', 'Xe dài 18,4 cm · rộng 9,2 cm · cao 5,1 cm', 'Hộp 19 × 7,5 × 10 cm', 'Bánh xe quay'],
    materials: 'Nhựa ABS. Tem dán có thể tháo mà không để lại keo.',
  },
  {
    slug: 'sieu-xe-f1-xanh',
    name: 'Siêu xe F1 Red Bull V002',
    price: 650000,
    category: 'car',
    image: '/images/f1-002-main.jpg',
    images: ['/images/f1-002-main.jpg', '/images/f1-002-1.jpg', '/images/f1-002-2.jpg', '/images/f1-002-3.jpg', '/images/f1-002-4.jpg', '/images/f1-002-5.jpg'],
    badge: 'New',
    short: '1639 chi tiết · xanh navy – vàng',
    description:
      'Mẫu F1 phối xanh navy và vàng theo màu Red Bull, dài 63 cm, gồm 1639 chi tiết. Cánh gió trước, hệ thống treo, khoang lái và cụm động cơ đều lắp riêng nên ráp xong nhìn rất “thật”.',
    details: ['Mã F1-V0002 · 1639 chi tiết', 'Dài 63 cm · rộng 24 cm · cao 14 cm', 'Cánh gió trước/sau và hệ thống treo chi tiết', 'Kèm sách hướng dẫn lắp ghép'],
    materials: 'Nhựa ABS. Lau bụi bằng khăn mềm, tránh dung môi.',
    featured: true,
  },
  {
    slug: 'sieu-xe-f1-den-vang',
    name: 'Siêu xe F1 đen vàng',
    price: 680000,
    category: 'car',
    image: '/images/f1-003-main.jpg',
    images: ['/images/f1-003-main.jpg', '/images/f1-003-1.jpg', '/images/f1-003-2.jpg', '/images/f1-003-3.jpg', '/images/f1-003-4.jpg', '/images/f1-003-5.jpg', '/images/f1-003-6.jpg', '/images/f1-003-7.jpg', '/images/f1-003-8.jpg'],
    short: 'Đen vàng · bản nổi bật',
    description:
      'Mẫu F1 phối đen và vàng, dáng thấp và dài đúng chất xe đua. Cánh gió, ống xả và hệ thống treo lắp chi tiết, hợp làm món trưng bày cho người mê tốc độ.',
    details: ['Mã F1-V0003', 'Phối màu đen và vàng', 'Cánh gió trước/sau chi tiết', 'Kèm sách hướng dẫn lắp ghép'],
    materials: 'Nhựa ABS. Lau bụi bằng khăn mềm, tránh dung môi.',
  },
  {
    slug: 'mo-hinh-cr7',
    name: 'Mô hình CR7',
    price: 500000,
    category: 'sport',
    image: '/images/cr7-s001-main.jpg',
    images: ['/images/cr7-s001-main.jpg', '/images/cr7-s001-1.jpg'],
    short: '854 chi tiết · 12+',
    description:
      'Mô hình cầu thủ Cristiano Ronaldo trong tư thế ăn mừng, đi kèm hộp và bệ trưng bày. Món quà cho người hâm mộ CR7.',
    details: ['Mã CR7-S001 · 854 chi tiết', 'Dành cho 12 tuổi trở lên', 'Kèm bệ trưng bày, bóng và nền số 7'],
    materials: 'Nhựa ABS, chi tiết in sẵn. Trưng nơi khô ráo, tránh ánh nắng trực tiếp.',
  },
  {
    slug: 'giay-bong-da-arsenal-2026',
    name: 'Giày bóng đá Arsenal 2026',
    price: 500000,
    category: 'sport',
    image: '/images/sfc-1.jpg',
    badge: 'New',
    short: 'Mô hình giày · bệ Arsenal',
    description:
      'Mô hình chiếc giày bóng đá phối vàng đen, in huy hiệu Arsenal và dòng chữ “ARSENAL - 2026” trên bệ đen. Món trưng bày cho người hâm mộ Pháo thủ.',
    details: ['Mã SFC-G001', 'Bệ trưng bày in tên CLB và năm', 'Kèm sách hướng dẫn lắp ghép'],
    materials: 'Nhựa ABS. Lau bụi bằng khăn mềm.',
  },
  {
    slug: 'giay-bong-da-barcelona-2026',
    name: 'Giày bóng đá Barcelona 2026',
    price: 500000,
    category: 'sport',
    image: '/images/sfc-2.jpg',
    badge: 'New',
    short: 'Mô hình giày · bệ Barça',
    description:
      'Mô hình giày bóng đá phối xanh đỏ đặc trưng Barcelona, in huy hiệu CLB và dòng chữ “FC BARCELONA - 2026” trên bệ đen.',
    details: ['Mã SFC-G002', 'Bệ trưng bày in tên CLB và năm', 'Kèm sách hướng dẫn lắp ghép'],
    materials: 'Nhựa ABS. Lau bụi bằng khăn mềm.',
  },
  {
    slug: 'giay-bong-da-liverpool-2026',
    name: 'Giày bóng đá Liverpool 2026',
    price: 500000,
    category: 'sport',
    image: '/images/sfc-3.jpg',
    short: 'Mô hình giày · bệ Anfield',
    description:
      'Mô hình giày bóng đá đỏ trắng của Liverpool, in huy hiệu và dòng chữ “ANFIELD - LIVERPOOL” trên bệ đen.',
    details: ['Mã SFC-G003', 'Bệ trưng bày in tên sân và CLB', 'Kèm sách hướng dẫn lắp ghép'],
    materials: 'Nhựa ABS. Lau bụi bằng khăn mềm.',
  },
  {
    slug: 'giay-bong-da-man-city-2026',
    name: 'Giày bóng đá Man City 2026',
    price: 500000,
    category: 'sport',
    image: '/images/sfc-4.jpg',
    short: 'Mô hình giày · bệ Man City',
    description:
      'Mô hình giày bóng đá xanh da trời của Manchester City, in huy hiệu CLB và dòng chữ “MANCHESTER CITY - 2026” trên bệ đen.',
    details: ['Mã SFC-G004', 'Bệ trưng bày in tên CLB và năm', 'Kèm sách hướng dẫn lắp ghép'],
    materials: 'Nhựa ABS. Lau bụi bằng khăn mềm.',
  },
  {
    slug: 'giay-bong-da-real-madrid-2026',
    name: 'Giày bóng đá Real Madrid 2024',
    price: 500000,
    category: 'sport',
    image: '/images/sfc-5.jpg',
    short: 'Mô hình giày · bệ Real',
    description:
      'Mô hình giày bóng đá trắng vàng của Real Madrid, in huy hiệu CLB và dòng chữ “REAL MADRID - 2024” trên bệ đen.',
    details: ['Mã SFC-G005', 'Bệ trưng bày in “REAL MADRID - 2024”', 'Kèm sách hướng dẫn lắp ghép'],
    materials: 'Nhựa ABS. Lau bụi bằng khăn mềm.',
  },
  {
    slug: 'giay-bong-da-man-united-2026',
    name: 'Giày bóng đá Man United 2026',
    price: 500000,
    category: 'sport',
    image: '/images/sfc-6.jpg',
    short: 'Mô hình giày · bệ MU',
    description:
      'Mô hình giày bóng đá đỏ đen của Manchester United, in huy hiệu CLB và dòng chữ “MAN UNITED - 2026” trên bệ đen.',
    details: ['Mã SFC-G006', 'Bệ trưng bày in tên CLB và năm', 'Kèm sách hướng dẫn lắp ghép'],
    materials: 'Nhựa ABS. Lau bụi bằng khăn mềm.',
  },
  {
    slug: 'giay-bong-da-49ers-2026',
    name: 'Giày bóng bầu dục 49ers 2026',
    price: 500000,
    category: 'sport',
    image: '/images/sfc-7.jpg',
    short: 'Mô hình giày · bệ 49ers',
    description:
      'Mô hình giày thể thao phối đỏ vàng của đội San Francisco 49ers, in logo SF và dòng chữ “49ERS - 2026” trên bệ đen.',
    details: ['Mã SFC-G007', 'Bệ trưng bày in tên đội và năm', 'Kèm sách hướng dẫn lắp ghép'],
    materials: 'Nhựa ABS. Lau bụi bằng khăn mềm.',
  },
  {
    slug: 'mo-hinh-messi-so-10',
    name: 'Mô hình Messi số 10',
    price: 450000,
    category: 'sport',
    image: '/images/messi-s002-main.jpg',
    images: ['/images/messi-s002-main.jpg', '/images/messi-s002-1.jpg'],
    short: '500 chi tiết · 10+',
    description:
      'Bộ mô hình nhỏ với số 10 dựng đứng, sân cỏ và các chi tiết màu sắc xung quanh. Lắp nhanh, hợp để trên bàn học.',
    details: ['Mã Messi-S002 · 500 chi tiết', 'Dành cho 10 tuổi trở lên', 'Kèm sân cỏ, cầu thủ và chữ MESSI'],
    materials: 'Nhựa ABS. Lau bụi bằng khăn mềm.',
  },
  {
    slug: 'nha-bay-flying-house',
    name: 'Nhà bay — Flying House',
    price: 600000,
    category: 'decor',
    image: '/images/up-001-main.jpg',
    images: ['/images/up-001-main.jpg', '/images/up-001-1.jpg', '/images/up-001-2.jpg', '/images/up-001-3.jpg', '/images/up-001-4.jpg', '/images/up-001-5.jpg'],
    badge: 'New',
    short: '2048 chi tiết · 8+',
    description:
      'Ngôi nhà nhiều màu cùng chùm bóng bay khổng lồ, lấy cảm hứng từ bộ phim hoạt hình về ông cụ và cậu bé. Bản lớn 2048 chi tiết, lắp xong cao gần nửa mét, đặt ở phòng khách là thành điểm nhấn ngay.',
    details: ['Mã UP-001 · 2048 chi tiết', 'Dành cho 8 tuổi trở lên', 'Hộp 46 × 30,5 × 8 cm', 'Kèm 3 nhân vật và chú chó'],
    materials: 'Nhựa ABS, chi tiết in sẵn. Trưng nơi khô ráo, tránh ánh nắng trực tiếp để màu không phai.',
    featured: true,
  },
  {
    slug: 'nha-bay-co-nho',
    name: 'Nhà bay cỡ nhỏ',
    price: 450000,
    category: 'decor',
    image: '/images/up-002-main.jpg',
    images: ['/images/up-002-main.jpg', '/images/up-002-1.jpg', '/images/up-002-2.jpg', '/images/up-002-3.jpg', '/images/up-002-4.jpg', '/images/up-002-5.jpg'],
    short: 'Cao 27 cm · 2 nhân vật',
    description:
      'Bản nhỏ của ngôi nhà bay: mái xanh, tường vàng xanh, chùm bóng bay trên nóc và cụm sân vườn có chú sóc. Ít chi tiết hơn bản lớn nên lắp trong một buổi tối.',
    details: ['Mã UP-002', 'Cao 27 cm · rộng 15 cm · sâu 11 cm', 'Kèm nhân vật, chó và cụm sân vườn'],
    materials: 'Nhựa ABS. Lau bụi bằng khăn mềm.',
  },
  {
    slug: 'hoa-hong-hop-qua',
    name: 'Hoa hồng hộp quà',
    price: 250000,
    category: 'decor',
    image: '/images/fl-001-main.jpg',
    images: ['/images/fl-001-main.jpg', '/images/fl-001-1.jpg', '/images/fl-001-2.jpg', '/images/fl-001-3.jpg', '/images/fl-001-4.jpg'],
    badge: 'New',
    short: 'Hoa hồng đỏ · hộp quà mở nắp',
    description:
      'Bông hồng đỏ bằng nhựa trong dựng trên thân và lá xanh, cắm trong hộp quà đã mở nắp. Mặt hộp có trái tim đỏ và những bông hoa nhỏ, cả món đặt trên đế tròn đỏ trắng. Đế có hộp nhạc: lên dây ở núm bên cạnh rồi thì hộp phát nhạc. Món quà nhỏ, lắp nhanh, hợp để trên bàn làm việc.',
    details: ['Mã FL-H001', 'Hoa hồng bằng nhựa trong, thân và lá xanh', 'Hộp quà mở nắp, in trái tim và hoa nhỏ', 'Đế tròn đỏ trắng có hộp nhạc, lên dây ở núm bên cạnh'],
    materials: 'Nhựa ABS và nhựa trong. Lau bụi bằng khăn mềm, không dùng dung môi vì sẽ làm mờ nhựa trong.',
  },
  {
    slug: 'cay-thong-noel-hop-nhac',
    name: 'Cây thông Noel hộp nhạc',
    price: 540000,
    category: 'decor',
    image: '/images/cm-001-main.jpg',
    images: ['/images/cm-001-main.jpg', '/images/cm-001-1.jpg', '/images/cm-001-2.jpg', '/images/cm-001-3.jpg', '/images/cm-001-4.jpg', '/images/cm-001-5.jpg'],
    badge: 'New',
    short: 'Có hộp nhạc · cao 42 cm',
    description:
      'Cây thông Noel lắp bằng chi tiết nhựa trong màu xanh, có ngôi sao vàng trên ngọn, chuông, gậy kẹo, ông già Noel và các hộp quà. Đế hình ngôi nhà tuyết có sân, hàng rào và cây nhỏ. Món này có hộp nhạc, lên dây rồi thì cây xoay và phát nhạc.',
    details: ['Mã CM-001 · 27,5 × 27,5 × 42 cm', 'Có hộp nhạc, cây xoay khi lên dây', 'Kèm ông già Noel, chuông, quà và hàng rào', 'Đế hình ngôi nhà tuyết'],
    materials: 'Nhựa ABS và nhựa trong. Lau bụi bằng khăn mềm, không dùng dung môi vì sẽ làm mờ nhựa trong.',
  },
  {
    slug: 'thap-avengers',
    name: 'Tháp Avengers',
    price: 2000000,
    category: 'decor',
    image: '/images/mv-001-main.jpg',
    images: ['/images/mv-001-main.jpg', '/images/mv-001-1.jpg', '/images/mv-001-2.jpg', '/images/mv-001-3.jpg', '/images/mv-001-4.jpg'],
    badge: 'New',
    short: '5201 chi tiết · cao 90 cm',
    description:
      'Toà tháp của biệt đội Avengers với mặt kính xanh, sân bay trên nóc và nhiều nhân vật bám theo toà nhà. Bản này có đèn LED gắn trong nên khi bật lên trông như toà nhà về đêm.',
    details: ['Mã MV-001 · 5201 chi tiết', 'Cao 90 cm khi lắp xong', 'Có đèn LED chiếu sáng bên trong', 'Kèm nhiều nhân vật và phi thuyền'],
    materials: 'Nhựa ABS và polycarbonate trong. Dùng khăn khô lau kính, không dùng dung môi.',
    featured: true,
  },
  {
    slug: 'bo-xuong-khung-long-t-rex',
    name: 'Bộ xương khủng long T-Rex',
    price: 1100000,
    category: 'decor',
    image: '/images/jt-001-main.jpg',
    images: ['/images/jt-001-main.jpg', '/images/jt-001-1.jpg', '/images/jt-001-2.jpg', '/images/jt-001-3.jpg'],
    badge: 'New',
    short: '3120 chi tiết · 18+',
    description:
      'Bộ xương khủng long bạo chúa dựng trên giá đỡ, có hàm, cổ, khớp chân và đuôi cử động được. Kèm bảng thông tin, hố phách và hai nhân vật nhỏ — hợp với người thích mô hình bảo tàng.',
    details: ['Mã JT-KL001 · 3120 chi tiết', 'Dành cho 18 tuổi trở lên', 'Hàm, cổ, chân và đuôi cử động được', 'Kèm bảng thông tin và hố phách'],
    materials: 'Nhựa ABS màu ngà. Trưng nơi khô ráo, tránh va đập mạnh vào các khớp.',
    featured: true,
  },
]

export const products: Product[] = rawProducts.map((p) => ({
  ...p,
  image: asset(p.image),
  images: p.images?.map(asset),
}))

export const categories = rawCategories.map((c) => ({ ...c, image: asset(c.image) }))

export const bySlug = (slug: string) => products.find((p) => p.slug === slug)
export const featured = products.filter((p) => p.featured)
export const newArrivals = products.filter((p) => p.badge === 'New')

export const badgeLabel = (badge: Product['badge']) => (badge === 'New' ? 'Mới' : badge === 'Bestseller' ? 'Bán chạy' : badge === 'Low stock' ? 'Sắp hết' : '')

export const FREE_SHIPPING_AT = 1500000
