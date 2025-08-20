export default function Newsletter() {
  return (
    <div className="bg-yellow-100 py-10 text-center">
      <h3 className="text-2xl font-bold mb-4">Đăng ký nhận tin khuyến mãi</h3>
      <form className="flex justify-center gap-2">
        <input type="email" placeholder="Nhập email của bạn" className="px-4 py-2 rounded border w-64"/>
        <button type="submit" className="bg-black text-white px-4 py-2 rounded">Đăng ký</button>
      </form>
    </div>
  );
}