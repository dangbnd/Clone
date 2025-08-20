import { useParams } from "react-router-dom";

export default function ProductDetail() {
  const { id } = useParams();
  return (
    <div className="container mx-auto p-8">
      <h2 className="text-3xl font-bold mb-4">Chi tiết sản phẩm {id}</h2>
      <p>Thông tin chi tiết về sản phẩm sẽ được hiển thị tại đây.</p>
    </div>
  );
}