import UmkmCard from '../../fragments/card/umkmCard';
import ClipPath from '../../fragments/label/ClipPath';
import MainLayout from '../../layouts/MainLayout';

const dummyData = [
  {
    id: 1,
    name: 'Amplang Udang',
    description:
      'Amplang Udang adalah camilan khas berbahan dasar udang segar yang diolah dengan bumbu pilihan, menghasilkan rasa gurih dan renyah. Diproduksi secara higienis oleh UMKM lokal, cocok dinikmati sebagai teman bersantai atau oleh-oleh khas daerah.',
    img: '/public/amplang.jpg',
  },
  {
    id: 2,
    name: 'Kerupuk Sagu',
    description:
      'Amplang Udang adalah camilan khas berbahan dasar udang segar yang diolah dengan bumbu pilihan, menghasilkan rasa gurih dan renyah. Diproduksi secara higienis oleh UMKM lokal, cocok dinikmati sebagai teman bersantai atau oleh-oleh khas daerah.',
    img: '/public/kerupuk-sagu.webp',
  },
];

const UmkmView = () => {
  return (
    <div className="flex flex-col px-[5%]">
      <div id="umkm" className="flex flex-col py-4">
        <ClipPath text="UMKM" />
        <div className="grid grid-cols-1 mt-4 gap-4 place-items-center sm:grid-cols-2">
          {dummyData.map((data, index) => (
            <UmkmCard key={index} data={data} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default UmkmView;
