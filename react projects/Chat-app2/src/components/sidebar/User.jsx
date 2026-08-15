export default function User({ name }) {
  return (
    <div className="p-2 bg-gray-200 rounded cursor-pointer hover:bg-gray-300">
      {name}
    </div>
  );
}