import React, { useContext } from "react";
import { StateContext } from "../contexts/State";

const ImageUpload = () => {
  const {uploadProfileImage, setSelectedImage} = useContext(StateContext)

  return (
    <>
      <div  className="mb-8 flex flex-col gap-4 lg:flex-row  justify-between">
        <article>
          <label htmlFor="upload" className="lg:hidden">
            Upload Profile Picture
          </label>
          <input type="file" name="upload" id="upload" onChange={(e) => setSelectedImage(e.target.files[0])} />
        </article>
        <button
          type="submit"
          onClick={uploadProfileImage}
          className="bg-purple-600 text-sm text-shadow-purple-100 font-bold py-2 px-6 hover:ring-4 hover:ring-purple-300 transition-all duration-150 rounded "
        >
          Upload Profile Image
        </button>
      </div>
    </>
  );
};

export default ImageUpload;
