import MainLayout from '../../layouts/MainLayout';

const HomeView = () => {
  return (
    <MainLayout>
      <div id="beranda" className="flex flex-col py-4">
        <div className="inline-block w-32 bg-primary text-white font-semibold px-6 py-2 [clip-path:polygon(0_0,100%_0,85%_100%,0%_100%)]">
          Profil
        </div>
        <div className="mt-4 flex flex-col gap-4 md:flex-row lg:gap-8">
          <p className="flex-1 text-sm text-justify">
            Desa Sungai Luar merupakan salah satu desa yang terletak di
            Kecamatan Batang Tuaka, Kabupaten Indragiri Hilir, Provinsi Riau.
            Desa ini memiliki karakteristik wilayah yang didominasi oleh lahan
            pertanian dan perkebunan, serta dikelilingi oleh jaringan sungai
            yang menjadi bagian penting dari kehidupan masyarakat sehari-hari.
            Mayoritas penduduk Desa Sungai Luar bekerja sebagai petani, nelayan,
            dan pelaku usaha kecil menengah. Keberagaman budaya dan tradisi
            masih sangat dijaga di desa ini, dengan berbagai kegiatan adat dan
            keagamaan yang terus dilestarikan dari generasi ke generasi. Sebagai
            bagian dari upaya menuju pembangunan yang berkelanjutan, Pemerintah
            Desa Sungai Luar berkomitmen untuk meningkatkan kualitas hidup
            masyarakat melalui pelayanan publik yang transparan, pengembangan
            infrastruktur desa, serta pemberdayaan ekonomi masyarakat lokal.
            Dengan potensi sumber daya alam dan manusia yang dimiliki, Desa
            Sungai Luar terus berbenah menjadi desa yang mandiri, maju, dan
            sejahtera.
          </p>
          <div className="flex-1 rounded-md overflow-hidden flex justify-center ">
            <img
              src="/public/jembatan.jpg"
              alt="Icon sungai luar"
              className="lg:w-[500px]"
            />
          </div>
        </div>
      </div>
    </MainLayout>
  );
};

export default HomeView;
