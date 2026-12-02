import React, { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { Button, Checkbox, Form, Input, InputNumber, Radio, Result, Select, Switch, message } from 'antd';
import { ArrowLeft } from 'lucide-react';
import ImageUploader from '@/admin/components/ImageUploader';
import { saveProduct, useAdminProducts } from '@/data/productStore';
import { calculatePrice, formatINR } from '@/utils/pricing';

const CATEGORIES = ['Gold', 'Diamond', 'Silver', 'Rose Gold', 'Coins'];
const PURITIES = ['22K', '18K'];
const DEFAULTS = {
  category: 'Gold', subCategory: '', purity: '22K', availablePurities: ['22K'], weightGrams: 1,
  makingChargePct: 10, stoneValue: 0, discountPct: 8, stock: 10, rating: 4.5, isDeal: false,
};

const Card = ({ title, children }) => (
  <section className="rounded-2xl bg-white p-6 border border-black/[0.06]">
    <h2 className="!text-lg !font-bold !tracking-tight mb-4">{title}</h2>
    {children}
  </section>
);

export default function ProductForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const products = useAdminProducts();
  const existing = products.find((p) => p.id === id);
  const [form] = Form.useForm();
  const [msg, holder] = message.useMessage();
  const [images, setImages] = useState(existing?.gallery?.length ? existing.gallery : existing?.image ? [existing.image] : []);
  const [main, setMain] = useState(existing?.image || '');
  const values = Form.useWatch([], form);

  if (id && !existing) {
    return <Result status="404" title="Product not found" extra={<Link to="/admin/products">Back to products</Link>} />;
  }

  const preview = calculatePrice({
    category: values?.category || 'Gold',
    purity: values?.purity || '22K',
    weightGrams: values?.weightGrams || 0,
    makingChargePct: values?.makingChargePct || 0,
    stoneValue: values?.stoneValue || 0,
    discountPct: values?.discountPct || 0,
  });

  const submit = async (active) => {
    const v = await form.validateFields().catch(() => null);
    if (!v) return;
    if (!main) return msg.error('Add at least one image');
    const stamp = Date.now();
    const base = existing || { id: `prod-${stamp}`, sku: `AC-${v.category.slice(0, 3).toUpperCase()}-${String(stamp).slice(-4)}`, soldCount: 0 };
    const result = saveProduct({
      ...base,
      ...v,
      active,
      image: main,
      gallery: images.includes(main) ? images : [main, ...images],
      availablePurities: v.availablePurities?.length ? v.availablePurities : [v.purity],
    });
    if (!result.ok) return msg.error(result.error);
    msg.success(active ? 'Product saved' : 'Saved as draft');
    return navigate('/admin/products');
  };

  return (
    <div className="space-y-4">
      {holder}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link to="/admin/products" className="inline-flex items-center gap-2 text-xl font-bold tracking-tight">
          <ArrowLeft className="h-5 w-5" /> {existing ? 'Edit product' : 'Add new product'}
        </Link>
        <div className="flex gap-2">
          <Button onClick={() => submit(false)}>Save draft</Button>
          <Button type="primary" onClick={() => submit(existing ? existing.active : true)}>{existing ? 'Save changes' : 'Add product'}</Button>
        </div>
      </div>

      <Form form={form} layout="vertical" requiredMark={false} initialValues={existing || DEFAULTS}>
        <div className="grid gap-4 lg:grid-cols-[1fr_380px]">
          <div className="space-y-4">
            <Card title="General information">
              <Form.Item label="Name product" name="name" rules={[{ required: true, whitespace: true, message: 'Enter a product name' }]}>
                <Input size="large" placeholder="e.g. Kaveri Temple Nakshi 22K Gold Ring" />
              </Form.Item>
              <Form.Item label="Description product" name="description">
                <Input.TextArea rows={5} placeholder="Describe the design, hallmark and finish" />
              </Form.Item>
              <div className="grid gap-x-6 sm:grid-cols-2">
                <Form.Item label="Purity" name="purity" extra="Pick the default purity">
                  <Radio.Group optionType="button" buttonStyle="solid" options={PURITIES} />
                </Form.Item>
                <Form.Item label="Available purities" name="availablePurities" extra="Shown as options on the product page">
                  <Checkbox.Group options={PURITIES} />
                </Form.Item>
              </div>
            </Card>

            <Card title="Pricing and stock">
              <div className="grid gap-x-6 sm:grid-cols-2">
                <Form.Item label="Weight (grams)" name="weightGrams" rules={[{ required: true, type: 'number', min: 0.1, message: 'Enter the weight' }]}>
                  <InputNumber size="large" min={0} step={0.1} style={{ width: '100%' }} />
                </Form.Item>
                <Form.Item label="Making charge (%)" name="makingChargePct"><InputNumber size="large" min={0} max={50} style={{ width: '100%' }} /></Form.Item>
                <Form.Item label="Stone value (₹)" name="stoneValue"><InputNumber size="large" min={0} step={500} style={{ width: '100%' }} /></Form.Item>
                <Form.Item label="Discount (%)" name="discountPct"><InputNumber size="large" min={0} max={60} style={{ width: '100%' }} /></Form.Item>
                <Form.Item label="Stock" name="stock"><InputNumber size="large" min={0} style={{ width: '100%' }} /></Form.Item>
                <Form.Item label="Rating shown on store" name="rating"><InputNumber size="large" min={0} max={5} step={0.1} style={{ width: '100%' }} /></Form.Item>
              </div>
              <div className="rounded-2xl bg-soft p-4 text-sm tabular-nums">
                <p className="mb-2 font-semibold">Price preview at today's rate</p>
                <div className="flex justify-between"><span className="text-ink/60">Metal value</span><span>{formatINR(preview.metalValue)}</span></div>
                <div className="flex justify-between"><span className="text-ink/60">Making charge</span><span>{formatINR(preview.makingCharge)}</span></div>
                <div className="flex justify-between"><span className="text-ink/60">GST (3%)</span><span>{formatINR(preview.gst)}</span></div>
                <div className="mt-2 flex justify-between border-t border-black/10 pt-2 font-bold"><span>Customer pays</span><span>{formatINR(preview.finalPrice)}</span></div>
              </div>
            </Card>
          </div>

          <div className="space-y-4">
            <Card title="Upload img">
              <ImageUploader images={images} setImages={setImages} main={main} setMain={setMain} />
            </Card>

            <Card title="Category">
              <Form.Item label="Product category" name="category" rules={[{ required: true }]}>
                <Select size="large" options={CATEGORIES.map((value) => ({ value }))} />
              </Form.Item>
              <Form.Item label="Sub-category" name="subCategory" extra="For example Rings, Necklaces or Earrings">
                <Input size="large" />
              </Form.Item>
              <Form.Item label="Badge" name="badge"><Input size="large" placeholder="e.g. Just in" /></Form.Item>
              <Form.Item label="Show in deals" name="isDeal" valuePropName="checked"><Switch /></Form.Item>
            </Card>
          </div>
        </div>
      </Form>
    </div>
  );
}
