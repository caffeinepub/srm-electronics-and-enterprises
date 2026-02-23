import { useState, useEffect } from 'react';
import { useAddProduct, useUpdateProduct } from '../hooks/useQueries';
import { Product, Category } from '../backend';
import { ExternalBlob } from '../backend';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Loader2 } from 'lucide-react';
import { toast } from 'sonner';

interface ProductFormProps {
  product: Product | null;
  onClose: () => void;
}

const categories = [
  { value: 'ledTVs', label: 'LED TVs' },
  { value: 'refrigerators', label: 'Refrigerators' },
  { value: 'washingMachines', label: 'Washing Machines' },
  { value: 'mobilePhones', label: 'Mobile Phones' },
  { value: 'laptopsTablets', label: 'Laptops & Tablets' },
  { value: 'kitchenAppliances', label: 'Kitchen Appliances' },
  { value: 'audioHomeTheater', label: 'Audio & Home Theater' },
  { value: 'fansCoolers', label: 'Fans & Coolers' },
  { value: 'invertersBatteries', label: 'Inverters & Batteries' },
  { value: 'accessoriesCables', label: 'Accessories & Cables' },
];

export default function ProductForm({ product, onClose }: ProductFormProps) {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [specifications, setSpecifications] = useState('');
  const [price, setPrice] = useState('');
  const [inventoryQuantity, setInventoryQuantity] = useState('');
  const [category, setCategory] = useState<string>('ledTVs');
  const [emiAvailable, setEmiAvailable] = useState(false);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [uploadProgress, setUploadProgress] = useState(0);

  const addProduct = useAddProduct();
  const updateProduct = useUpdateProduct();

  useEffect(() => {
    if (product) {
      setName(product.name);
      setDescription(product.description);
      setSpecifications(product.specifications);
      setPrice(Number(product.price).toString());
      setInventoryQuantity(Number(product.inventoryQuantity).toString());
      setCategory(product.category as string);
      setEmiAvailable(product.emiAvailable);
    }
  }, [product]);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setImageFile(e.target.files[0]);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!name.trim() || !price || !inventoryQuantity) {
      toast.error('Please fill in all required fields');
      return;
    }

    if (!product && !imageFile) {
      toast.error('Please select an image');
      return;
    }

    try {
      let imageBlob: ExternalBlob;

      if (imageFile) {
        const arrayBuffer = await imageFile.arrayBuffer();
        const uint8Array = new Uint8Array(arrayBuffer);
        imageBlob = ExternalBlob.fromBytes(uint8Array).withUploadProgress((percentage) => {
          setUploadProgress(percentage);
        });
      } else if (product) {
        imageBlob = product.image;
      } else {
        throw new Error('No image provided');
      }

      const productData: Product = {
        id: product?.id || `product-${Date.now()}`,
        name: name.trim(),
        description: description.trim(),
        specifications: specifications.trim(),
        price: BigInt(price),
        inventoryQuantity: BigInt(inventoryQuantity),
        category: category as Category,
        emiAvailable,
        image: imageBlob,
      };

      if (product) {
        await updateProduct.mutateAsync(productData);
        toast.success('Product updated successfully');
      } else {
        await addProduct.mutateAsync(productData);
        toast.success('Product added successfully');
      }

      onClose();
    } catch (error) {
      console.error('Error saving product:', error);
      toast.error('Failed to save product');
    }
  };

  const isLoading = addProduct.isPending || updateProduct.isPending;

  return (
    <Dialog open={true} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{product ? 'Edit Product' : 'Add New Product'}</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label htmlFor="name">Product Name *</Label>
            <Input
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter product name"
              required
            />
          </div>

          <div>
            <Label htmlFor="category">Category *</Label>
            <Select value={category} onValueChange={setCategory}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {categories.map((cat) => (
                  <SelectItem key={cat.value} value={cat.value}>
                    {cat.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Enter product description"
              rows={3}
            />
          </div>

          <div>
            <Label htmlFor="specifications">Specifications</Label>
            <Textarea
              id="specifications"
              value={specifications}
              onChange={(e) => setSpecifications(e.target.value)}
              placeholder="Enter product specifications"
              rows={3}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="price">Price (₹) *</Label>
              <Input
                id="price"
                type="number"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                placeholder="Enter price"
                required
              />
            </div>

            <div>
              <Label htmlFor="inventory">Inventory Quantity *</Label>
              <Input
                id="inventory"
                type="number"
                value={inventoryQuantity}
                onChange={(e) => setInventoryQuantity(e.target.value)}
                placeholder="Enter quantity"
                required
              />
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <Checkbox
              id="emi"
              checked={emiAvailable}
              onCheckedChange={(checked) => setEmiAvailable(checked as boolean)}
            />
            <Label htmlFor="emi" className="cursor-pointer">
              EMI/Finserv Available
            </Label>
          </div>

          <div>
            <Label htmlFor="image">Product Image {!product && '*'}</Label>
            <Input
              id="image"
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              required={!product}
            />
            {uploadProgress > 0 && uploadProgress < 100 && (
              <p className="text-sm text-muted-foreground mt-1">
                Upload progress: {uploadProgress}%
              </p>
            )}
          </div>

          <div className="flex gap-3">
            <Button
              type="submit"
              className="flex-1 bg-yellow-500 hover:bg-yellow-600"
              disabled={isLoading}
            >
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Saving...
                </>
              ) : product ? (
                'Update Product'
              ) : (
                'Add Product'
              )}
            </Button>
            <Button type="button" variant="outline" onClick={onClose} disabled={isLoading}>
              Cancel
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
