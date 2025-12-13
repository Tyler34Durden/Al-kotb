import { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { FolderOpen } from 'lucide-react';
import { useCategories } from '../../hooks/useMedia';

export function CategoriesPage() {
  const navigate = useNavigate();
  const { data: categories = [], isLoading, isError, error } = useCategories();

  const total = useMemo(() => (Array.isArray(categories) ? categories.length : 0), [categories]);

  if (isLoading) return <div className="container mx-auto px-4 py-12">جارٍ تحميل الفئات...</div>;
  if (isError) return <div className="container mx-auto px-4 py-12 text-red-600">تعذر تحميل الفئات: {(error as any)?.message || 'خطأ'}</div>;

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl text-primary mb-2">الفئات</h2>
          <p className="text-gray-600">قائمة الفئات المتاحة في الموقع</p>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FolderOpen className="h-5 w-5" />
            قائمة الفئات ({total})
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="text-right">اسم الفئة</TableHead>
                  <TableHead className="text-right">الوصف</TableHead>
                  <TableHead className="text-right">عدد المنتجات</TableHead>
                  <TableHead className="text-right">تاريخ الإضافة</TableHead>
                  <TableHead className="text-right">عرض</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {categories.map((category: any) => (
                  <TableRow key={category.id}>
                    <TableCell className="text-right">
                      <div className="flex items-center gap-2 justify-end">
                        <FolderOpen className="h-4 w-4 text-primary" />
                        <div className="flex flex-col">
                          <span className="font-medium">{category.name}</span>
                          {category.slug && <span className="text-xs text-gray-500">{category.slug}</span>}
                        </div>
                      </div>
                    </TableCell>

                    <TableCell className="text-right max-w-xs">
                      <p className="text-sm text-gray-600 truncate">
                        {category.description || category.short_description || '-'}
                      </p>
                    </TableCell>

                    <TableCell className="text-right">
                      <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-sm">
                        {(Array.isArray(category.products) ? category.products.length : (category.productsCount ?? '-'))}
                      </span>
                    </TableCell>

                    <TableCell className="text-right">
                      {category.createdAt ? new Date(category.createdAt).toLocaleDateString('ar-SA') : '-'}
                    </TableCell>

                    <TableCell className="text-right">
                      <div className="flex justify-end">
                        <Button size="sm" onClick={() => navigate(`/products/${category.slug || category.id}`)}>
                          عرض المنتجات
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}