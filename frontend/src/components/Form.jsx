import { useContext } from "react";
import { StateContext } from "../contexts/State.jsx";
import Links from "./Links.jsx";
import ImageUpload from "./ImageUpload.jsx";
import Template from "./Template.jsx";

const Form = () => {
  const { name, setName, bio, setBio } = useContext(StateContext);

  return (
    <>
      <div>
        {/* {image uploads} */}
        <ImageUpload/>

        <form className="flex flex-col gap-8" action="">
          <article>
            <label htmlFor="name">Enter your name</label>
            <input
              type="text"
              name="name"
              id="name"
              placeholder="Enter your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </article>

          <article>
            <label htmlFor="bio">Bio</label>
            <textarea
              name="bio"
              id="bio"
              cols="30"
              rows="5"
              placeholder="tell us something about yourself"
              value={bio}
              onChange={(e) => setBio(e.target.value)}
            ></textarea>
          </article>

        </form>
          <article className="mt-8">
            <Links/>
          </article>

        <Template/>
      </div>
    </>
  );
};

export default Form;
