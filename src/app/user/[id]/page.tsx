export default function Page({ params }: { params: { id: string } }) { 
  return (
    <div className="pt-32 px-4 max-w-7xl mx-auto">
      <h1 className="text-4xl font-bold mb-4 text-emerald-900">Seller Profile</h1>
      <p className="text-slate-500">Public profile for seller ID: {params.id}.</p>
    </div>
  ); 
}
