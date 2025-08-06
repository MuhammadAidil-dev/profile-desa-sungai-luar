const UmkmCard = ({ data }) => {
  return (
    <div className=" p-4 bg-white shadow-sm flex flex-col gap-4 rounded-md">
      <div className="flex-1 max-h-[200px] overflow-hidden">
        <img
          src={data.img}
          alt="umkm image"
          className="rounded-sm w-full object-cover hover:scale-105 transition-transform duration-300"
        />
      </div>
      <div className="flex flex-col">
        <h3 className="text-lg font-semibold text-dark md:text-xl">
          {data.name}
        </h3>
        <p className="text-dark text-sm">{data.description}</p>
      </div>
    </div>
  );
};

export default UmkmCard;
