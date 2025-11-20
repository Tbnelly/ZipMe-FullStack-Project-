import { useContext } from "react";
import { StateContext } from "../contexts/State.jsx";
import { AdvancedImage } from "@cloudinary/react";
import { Cloudinary } from "@cloudinary/url-gen";
import { fill } from "@cloudinary/url-gen/actions/resize";

const Phone = () => {
  const { name, bio, links, imageData, image } = useContext(StateContext);

  // Create Cloudinary instance (browser safe)
  const cld = new Cloudinary({
    cloud: {
      cloudName: "djsirsymb",
    },
  });

  // Generate image if available
  const img = imageData
    ? cld.image(imageData.public_id).resize(fill().width(160).height(160))
    : null;

  return (
    <div
      style={{ height: 700, borderRadius: 40, background: `url(${image}) no-repeat center/cover` 
    }}
      className="border-8 border-black w-full sm:w-96 sm:mx-auto md:scale-90 md:fixed md:right-8 lg:right-20 xl:right-32 2xl:right-52 overflow-auto"
    >
      <div className="p-8">
        <article>
          {img && (
            <AdvancedImage
              cldImg={img}
              className="w-40 h-40 rounded-full shadow block mx-auto mb-8 object-cover"
              alt="Profile Image"
            />
          )}
        </article>

        <article>
          <h1 className="text-center text-xl font-bold text-slate-800">
            {name}
          </h1>
          <p className="mt-4 text-center">{bio}</p>
        </article>

        <ul className="mt-8 text-center">
          {links.map((link, index) => (
            <li
              key={index}
              className="cursor-pointer mb-4 py-3 px-2 bg-white rounded shadow text-slate-600 font-bold pop"
            >
              {link.title}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default Phone;
