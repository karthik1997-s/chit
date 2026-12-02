import React, { useState } from 'react';
import { Button, Input, Upload, message } from 'antd';
import { ImagePlus, Plus, UploadCloud, X } from 'lucide-react';
import { compressImage } from '@/utils/image';

const MAX_IMAGES = 6;
const MAX_MB = 5;

// Upload photos from your device (resized in the browser) or paste a link.
export default function ImageUploader({ images, setImages, main, setMain }) {
  const [msg, holder] = message.useMessage();
  const [url, setUrl] = useState('');

  const addOne = (src) => {
    setImages((list) => (list.includes(src) ? list : [...list, src].slice(0, MAX_IMAGES)));
    setMain((m) => m || src);
  };

  const beforeUpload = async (file) => {
    if (!/^image\/(jpeg|png|webp)$/.test(file.type)) {
      msg.error('Use a JPG, PNG or WEBP image');
      return Upload.LIST_IGNORE;
    }
    if (file.size > MAX_MB * 1024 * 1024) {
      msg.error(`${file.name} is larger than ${MAX_MB} MB`);
      return Upload.LIST_IGNORE;
    }
    if (images.length >= MAX_IMAGES) {
      msg.warning(`You can add up to ${MAX_IMAGES} images`);
      return Upload.LIST_IGNORE;
    }
    try {
      addOne(await compressImage(file));
    } catch (err) {
      msg.error(err.message);
    }
    return Upload.LIST_IGNORE; // never sent anywhere; stored in the browser
  };

  const addUrl = () => {
    const u = url.trim();
    if (!/^https?:\/\/\S+$/i.test(u)) return msg.error('Enter a full image link starting with http or https');
    addOne(u);
    return setUrl('');
  };

  const remove = (u) => {
    const rest = images.filter((x) => x !== u);
    setImages(rest);
    if (main === u) setMain(rest[0] || '');
  };

  const uploadProps = { accept: '.jpg,.jpeg,.png,.webp', multiple: true, showUploadList: false, beforeUpload };

  return (
    <div>
      {holder}
      {main ? (
        <div className="aspect-square overflow-hidden rounded-2xl bg-[#F5F5F5]">
          <img src={main} alt="" className="h-full w-full object-cover" />
        </div>
      ) : (
        <Upload.Dragger {...uploadProps} style={{ padding: '24px 8px', background: '#FAFAFA' }}>
          <UploadCloud className="mx-auto h-10 w-10 text-brand" />
          <p className="mt-3 text-sm font-semibold">Drag and drop images here, or click to upload</p>
          <p className="mt-1 text-xs text-ink/50">JPG, PNG or WEBP, up to {MAX_MB} MB each. Up to {MAX_IMAGES} images.</p>
        </Upload.Dragger>
      )}

      <div className="mt-3 flex flex-wrap gap-2">
        {images.map((u) => (
          <div key={u.slice(-40)} className={`relative h-16 w-16 overflow-hidden rounded-xl border-2 ${main === u ? 'border-brand' : 'border-transparent'}`}>
            <button type="button" aria-label="Use as main image" onClick={() => setMain(u)} className="h-full w-full">
              <img src={u} alt="" className="h-full w-full object-cover" />
            </button>
            <button type="button" aria-label="Remove image" onClick={() => remove(u)} className="absolute right-0.5 top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-black/70 text-white">
              <X className="h-3 w-3" />
            </button>
          </div>
        ))}
        {images.length > 0 && images.length < MAX_IMAGES && (
          <Upload {...uploadProps}>
            <button type="button" aria-label="Add image" className="flex h-16 w-16 items-center justify-center rounded-xl border-2 border-dashed border-black/20 text-ink/50 hover:border-brand hover:text-brand">
              <Plus className="h-5 w-5" />
            </button>
          </Upload>
        )}
      </div>

      <div className="mt-4 flex gap-2">
        <Input prefix={<ImagePlus className="h-4 w-4 text-ink/40" />} value={url} onChange={(e) => setUrl(e.target.value)} onPressEnter={addUrl} placeholder="Or paste an image link" />
        <Button onClick={addUrl}>Add</Button>
      </div>
      <p className="mt-3 text-xs text-ink/50">Photos are resized and saved in this browser. The first or highlighted one is the main image.</p>
    </div>
  );
}
