import { useState } from "react";
import StateContext from "./StateContext";
import axios from "axios";

const data = [
  {
    image: "/templates/template1.png"
  },
  {
    image: "/templates/template2.jpg"
  },
  {
    image: "/templates/template3.jpg"
  },
  {
    image: "/templates/template4.jpg"
  },
  {
    image: "/templates/template5.jpg"
  },
  {
    image: "/templates/template6.jpg"
  },
  {
    image: "/templates/template7.jpg"
  },
  {
    image: "/templates/template8.jpg"
  },
  {
    image: "/templates/template9.jpg"
  },
  {
    image: "/templates/template10.jpg"
  },
]

export default function State({ children }) {
  const [name, setName] = useState("");
  const [bio, setBio] = useState("");
  const [links, setLinks] = useState([]);
  const [link, setLink] = useState("");
  const [profileImage, setProfileImage] = useState({});
  const [selectedImage, setSelectedImage] = useState([]);
  const [imageData, setImageData] = useState(null);
  const [templates] = useState(data);
  const [value, setValue] = useState(0);

  const {image} = templates[value];
 
  const handleSubmit = (e) => {
    e.preventDefault();

    if (link) {
      const newItem = {
        id: new Date().getTime().toString(),
        title: link,
      };
      setLinks([newItem, ...links]);
      setLink("");
    } else {
      alert("Input Cannot be empty");
    }
  };

  const handleDelete = (id) => {
    setLinks(links.filter((link)=>link.id !== id));
  }

  const uploadProfileImage = () => {
    const formData = new FormData();
    formData.append("file", selectedImage);
    formData.append("upload_preset", "linktree");

    const postProfileImage = async () => {
      try{
        const response = await axios.post("https://api.cloudinary.com/v1_1/djsirsymb/image/upload", formData);
        setImageData(response.data);
        console.log(response.data);
      } catch(error){ {
        console.error("Error uploading image:", error);
      }
    }
  }

  postProfileImage();
}

  const context = {
    name,
    setName,
    bio,
    setBio,
    links,
    setLinks,
    link,
    setLink,
    handleSubmit,
    handleDelete,
    uploadProfileImage,
    profileImage,
    setProfileImage,
    selectedImage,
    setSelectedImage,
    imageData,
    image,
    templates,
    value,
    setValue,
  };

  return (
    <StateContext.Provider value={context}>{children}</StateContext.Provider>
  );
}
