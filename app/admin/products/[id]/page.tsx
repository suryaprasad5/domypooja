import { notFound } from 'next/navigation'
import { getProduct } from '@/lib/shop'
import { SERVICES } from '@/data/services'
import ProductForm from '@/components/admin/ProductForm'

export default async function EditProduct({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const product = id === 'new' ? null : await getProduct(id, true)
  if (id !== 'new' && !product) notFound()
  const services = SERVICES.map(s => ({ id: s.id, name: s.name })).sort((a, b) => a.name.localeCompare(b.name))
  return (
    <>
      <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.6rem', marginBottom: 14 }}>{product ? `Edit: ${product.name}` : 'Add a product'}</h2>
      <ProductForm product={product} services={services} />
    </>
  )
}
