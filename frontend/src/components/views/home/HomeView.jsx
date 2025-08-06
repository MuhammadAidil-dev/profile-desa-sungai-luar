import ClipPath from '../../fragments/label/ClipPath';

const HomeView = () => {
  return (
    <>
      <div id="beranda" className="w-full h-screen relative">
        <img
          src="/public/sungai_luar.jpg"
          alt="desa sungai luar"
          className="w-full object-cover h-screen"
        />
        <div className="bg-black/55 absolute inset-0 w-full h-screen flex justify-center items-center">
          <div className="flex flex-col gap-4">
            <h2 className="text-3xl font-bold text-white md:text-4xl">
              Desa Sungai Luar
            </h2>
            <button className="text-white cursor-pointer font-semibold text-sm bg-primary w-32 py-2 px-4 rounded-sm mx-auto hover:bg-hover transition-colors">
              Jelajahi
            </button>
          </div>
        </div>
      </div>

      <div id="profile" className="flex flex-col py-4 px-[5%] mt-8">
        <ClipPath text="Profil" />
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
    </>
  );
};

export default HomeView;
