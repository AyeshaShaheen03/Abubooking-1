import Image from "next/image";

interface SingleFeatureProps {
  feature: {
    id: string;
    image: string;
    title: {
      en: string;
      ar: string;
    };
    description: {
      en: string;
      ar: string;
    };
  };
  locale: string;
}

const SingleFeature: React.FC<SingleFeatureProps> = ({ feature, locale }) => {
  return (
    <div className="card h-full border-2 rounded-md  shadow-lg transition-shadow duration-300 hover:shadow-2xl">
      <div className="p-3 flex align-middle justify-center">
        <Image
          src={feature.image}
          alt={feature.title[locale]}
          width={500}
          height={200}
          className="card-img-top flex rounded-md "
        />
      </div>
      <div className="p-2">
        <h4 className="text-lg font-bold">{feature.title[locale]}</h4>
        <p className="text-gray-700">{feature.description[locale]}</p>
      </div>
    </div>
  );
};

export default SingleFeature;
