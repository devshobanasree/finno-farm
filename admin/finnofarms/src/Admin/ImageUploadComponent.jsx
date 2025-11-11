import React, { useState } from 'react';
function ImageUploadComponent() {
  const [image, setImage] = useState("");
  const [url, setUrl] = useState("");
  const uploadImage = () => {
    const data = new FormData();
    const upload_preset = process.env.REACT_APP_CLOUDINARY_PRODUCTUPLOAD_PRESET;
    const cloud_name = process.env.REACT_APP_CLOUDINARY_CLOUD_NAME;
    data.append("file", image)
    data.append("upload_preset", upload_preset)
    data.append("cloud_name", cloud_name)
    fetch(`https://api.cloudinary.com/v1_1/${cloud_name}/image/upload`, {
      method: "post",
      body: data
    })
      .then(resp => resp.json())
      .then(data => {
        setUrl(data.url)
      })
      .catch(err => console.log(err))
  }
  return (
    <div>
      <div>
        <input type="file" onChange={(e) => setImage(e.target.files[0])}></input>
        <button onClick={uploadImage}>Upload</button>
      </div>
      <div>
        <h1>Uploaded image will be displayed here</h1>
        <img src={url} />
      </div>
    </div>
  )
}
export default ImageUploadComponent;