const DashboardFooter = () => {
  return (
    <footer className="bg-brand-navy py-6 mt-8">
      <div className="flex flex-col items-center gap-2">
        <div className="w-[150px] h-[90px] rounded-lg bg-brand-amber flex items-center justify-center font-bold text-brand-black text-lg">
          <img src="/cie.png" alt="Logo" className="w-[120px] h-[60px]" />
        </div>
        <p className="text-brand-gray text-sm text-center">
          Prefeitura Municipal de Teresópolis // 2026 // Departamento de
          Governança e Dados
        </p>
      </div>
    </footer>
  );
};

export default DashboardFooter;
