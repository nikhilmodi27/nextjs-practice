import Link from "next/link";

const Products = () => {
  return (
    <div>
      <li>
        <Link href="/products/1">User1</Link>
      </li>
      <li>
        <Link href="/products/2">User2</Link>
      </li>
      <li>
        <Link href="/products/3">User3</Link>
      </li>
    </div>
  );
};

export default Products;
