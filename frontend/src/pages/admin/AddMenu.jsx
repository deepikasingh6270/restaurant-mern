import { useState, useContext } from 'react';
import { AppContext } from '../../context/AppContext';
import { Upload } from "lucide-react";
import toast from 'react-hot-toast';

const AddMenu = () => {
  const { axios, navigate, loading, setLoading, categories } = useContext(AppContext);
  const [formData, setFormData] = useState({
    name: "",
    price: "",
    description: "",
    category: "",
    image: null,
  });
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    setFile(selectedFile);
    setFormData({ ...formData, image: selectedFile });
    if (selectedFile) setPreview(URL.createObjectURL(selectedFile));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      const dataForm = new FormData();
      dataForm.append("name", formData.name);
      dataForm.append("price", formData.price);
      dataForm.append("description", formData.description);
      dataForm.append("category", formData.category);
      dataForm.append("image", formData.image);

      const { data } = await axios.post("/api/menu/add", dataForm, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      if (data.success) {
        toast.success(data.message);
        navigate("/admin/menus");
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className='py-12'>
      <form onSubmit={handleSubmit} className='max-w-2xl w-full flex flex-col gap-5'>
        <input type="text" name="name" value={formData.name} onChange={handleChange} placeholder="Menu Name" required className='input-field' />
        <input type="number" name="price" value={formData.price} onChange={handleChange} placeholder="Menu Price" required className='input-field' />
        <input type="text" name="description" value={formData.description} onChange={handleChange} placeholder="Menu Description" required className='input-field' />
        <select name="category" value={formData.category} onChange={handleChange} className='input-field' required>
          <option value="">Select a category</option>
          {categories.map((c) => <option key={c._id} value={c._id}>{c.name}</option>)}
        </select>

        <input type="file" id="fileUpload" className='hidden' onChange={handleFileChange} required />
        <label htmlFor='fileUpload' className='upload-label'>
          <Upload className='w-8 h-8' />
          <span>{file ? file.name : "Click to upload an image"}</span>
        </label>

        {preview && <img src={preview} alt="preview" className='w-22' />}

        <button className='bg-orange-500 text-white px-8 py-3'>{loading ? "Adding..." : "Add Menu"}</button>
      </form>
    </div>
  );
};

export default AddMenu;