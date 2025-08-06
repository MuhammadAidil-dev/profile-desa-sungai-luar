const ClipPath = ({ text = 'label' }) => {
  return (
    <div className="inline-block w-32 bg-primary text-white font-semibold px-6 py-2 [clip-path:polygon(0_0,100%_0,85%_100%,0%_100%)]">
      {text}
    </div>
  );
};

export default ClipPath;
