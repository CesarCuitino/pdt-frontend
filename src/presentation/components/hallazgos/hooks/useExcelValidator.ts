import * as XLSX from 'xlsx';

export const useExcelValidator = (requiredColumns: string[]) => {
  const validateExcelFile = async (file: File): Promise<boolean> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      
      reader.onload = (e) => {
        try {
          const data = e.target?.result as ArrayBuffer;
          const workbook = XLSX.read(new Uint8Array(data), { type: 'array' });
          const firstSheet = workbook.Sheets[workbook.SheetNames[0]];
          const jsonData = XLSX.utils.sheet_to_json(firstSheet, { header: 1 });
          
          if (jsonData.length < 2) {
            reject(new Error('El archivo está vacío o no contiene datos'));
            return;
          }
          
          const headers = (jsonData[0] as string[]).map(header => 
            header.toLowerCase().trim()
          );
          
          const missingColumns = requiredColumns.filter(
            col => !headers.includes(col.toLowerCase())
          );
          
          if (missingColumns.length > 0) {
            reject(new Error(`Faltan las siguientes columnas requeridas: ${missingColumns.join(', ')}`));
            return;
          }
          
          resolve(true);
        } catch (error) {
          reject(new Error('Error al procesar el archivo Excel'));
        }
      };
      
      reader.onerror = () => {
        reject(new Error('Error al leer el archivo'));
      };
      
      reader.readAsArrayBuffer(file);
    });
  };

  return { validateExcelFile };
};