import { useEffect, useState } from 'react';
import { ImagePlus, PackagePlus, RefreshCcw, Upload } from 'lucide-react';
import { storeCategories } from '../../data/storeCategories';

const createInitialState = (product) => ({
  name: product?.name ?? '',
  description: product?.description ?? '',
  price: product?.price?.toString() ?? '',
  category: product?.category ?? storeCategories[0]?.slug ?? '',
  stock: product?.stock?.toString() ?? '',
  imageUrl:
    typeof product?.image === 'string' && /^https?:\/\//i.test(product.image) ? product.image : ''
});

const AdminProductForm = ({ product, isSaving, onCancel, onSubmit }) => {
  const [formValues, setFormValues] = useState(() => createInitialState(product));
  const [imageFile, setImageFile] = useState(null);
  const [filePreviewUrl, setFilePreviewUrl] = useState('');

  useEffect(() => {
    return () => {
      if (filePreviewUrl) {
        URL.revokeObjectURL(filePreviewUrl);
      }
    };
  }, [filePreviewUrl]);

  const previewImage =
    filePreviewUrl || formValues.imageUrl.trim() || product?.image || '/fallback-image.svg';

  const isEditing = Boolean(product?._id);

  const handleFieldChange = (event) => {
    const { name, value } = event.target;
    setFormValues((currentValues) => ({
      ...currentValues,
      [name]: value
    }));
  };

  const handleFileChange = (event) => {
    const nextFile = event.target.files?.[0] ?? null;

    if (filePreviewUrl) {
      URL.revokeObjectURL(filePreviewUrl);
    }

    setImageFile(nextFile);
    setFilePreviewUrl(nextFile ? URL.createObjectURL(nextFile) : '');
  };

  const handleResetImage = () => {
    if (filePreviewUrl) {
      URL.revokeObjectURL(filePreviewUrl);
    }

    setImageFile(null);
    setFilePreviewUrl('');
    setFormValues((currentValues) => ({
      ...currentValues,
      imageUrl: ''
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    onSubmit({
      values: {
        name: formValues.name.trim(),
        description: formValues.description.trim(),
        price: formValues.price,
        category: formValues.category,
        stock: formValues.stock,
        imageUrl: formValues.imageUrl.trim()
      },
      imageFile
    });
  };

  return (
    <section className="surface-card p-6 md:p-8">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <span className="eyebrow">{isEditing ? 'Edit product' : 'Add product'}</span>
          <h2 className="mt-3 text-2xl font-semibold tracking-tight text-slate-950">
            {isEditing ? 'Edit product details' : 'Add a new product'}
          </h2>
          <p className="mt-3 max-w-xl text-sm leading-6 text-slate-500">
            Upload a product photo or paste an image link. If you add both, the uploaded photo
            will be used.
          </p>
        </div>

        {isEditing ? (
          <button type="button" onClick={onCancel} className="btn-secondary">
            Cancel edit
          </button>
        ) : null}
      </div>

      <form onSubmit={handleSubmit} className="mt-8 grid gap-8 xl:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-5">
          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">Product name</label>
              <input
                type="text"
                name="name"
                value={formValues.name}
                onChange={handleFieldChange}
                className="field"
                placeholder="Nova Wireless Headphones"
                required
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">Category</label>
              <select
                name="category"
                value={formValues.category}
                onChange={handleFieldChange}
                className="field"
                required
              >
                {storeCategories.map((category) => (
                  <option key={category.slug} value={category.slug}>
                    {category.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">Price</label>
              <input
                type="number"
                min="0"
                step="0.01"
                name="price"
                value={formValues.price}
                onChange={handleFieldChange}
                className="field"
                placeholder="129"
                required
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">Stock</label>
              <input
                type="number"
                min="0"
                step="1"
                name="stock"
                value={formValues.stock}
                onChange={handleFieldChange}
                className="field"
                placeholder="24"
                required
              />
            </div>
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">Description</label>
            <textarea
              name="description"
              value={formValues.description}
              onChange={handleFieldChange}
              className="textarea-field"
              placeholder="Write a clear product summary for shoppers."
              required
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">Image link</label>
            <div className="relative">
              <ImagePlus
                size={18}
                className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
              />
              <input
                type="url"
                name="imageUrl"
                value={formValues.imageUrl}
                onChange={handleFieldChange}
                className="field pl-11"
                placeholder="https://your-image-link.com/photo.jpg"
              />
            </div>
            <p className="mt-2 text-xs text-slate-400">
              Paste a direct image link, or upload a photo below.
            </p>
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">Upload photo</label>
            <label className="flex cursor-pointer items-center justify-between rounded-[24px] border border-dashed border-slate-300 bg-slate-50 px-4 py-4 text-sm text-slate-500 transition hover:border-primary-300 hover:bg-primary-50/40">
              <span className="inline-flex items-center gap-3">
                <Upload size={18} className="text-primary-600" />
                {imageFile ? imageFile.name : 'Choose JPG, PNG, or WEBP up to 5MB'}
              </span>
              <span className="badge-chip">Browse</span>
              <input
                type="file"
                accept="image/png,image/jpeg,image/webp"
                className="hidden"
                onChange={handleFileChange}
              />
            </label>
          </div>
        </div>

        <div className="space-y-5">
          <div className="surface-subtle p-5">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-400">
              Preview
            </p>
            <div className="mt-4 overflow-hidden rounded-[24px] bg-white shadow-sm">
              <img
                src={previewImage}
                alt={formValues.name || 'Product preview'}
                className="h-72 w-full object-cover"
                onError={(event) => {
                  event.target.src = '/fallback-image.svg';
                }}
              />
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              <span className="badge-chip capitalize">
                {formValues.category || 'Uncategorized'}
              </span>
              <span className="badge-chip">
                {formValues.stock ? `${formValues.stock} in stock` : 'Add stock'}
              </span>
            </div>
            <p className="mt-4 text-xl font-semibold tracking-tight text-slate-950">
              {formValues.name || 'Product name'}
            </p>
            <p className="mt-2 text-sm leading-6 text-slate-500">
              {formValues.description || 'This is how the product details will look to shoppers.'}
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <button type="submit" disabled={isSaving} className="btn-primary">
              {isEditing ? <RefreshCcw size={18} /> : <PackagePlus size={18} />}
              {isSaving ? 'Saving...' : isEditing ? 'Update product' : 'Create product'}
            </button>
            <button type="button" onClick={handleResetImage} className="btn-secondary">
              Clear image
            </button>
          </div>
        </div>
      </form>
    </section>
  );
};

export default AdminProductForm;
