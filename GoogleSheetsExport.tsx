import { useState } from 'react';
import { Button } from './ui/button';
import { Download, ExternalLink, Copy, Check } from 'lucide-react';
import { projectId, publicAnonKey } from '../utils/supabase/info';

export function GoogleSheetsExport() {
  const [isExporting, setIsExporting] = useState(false);
  const [exportData, setExportData] = useState<any[]>([]);
  const [showInstructions, setShowInstructions] = useState(false);
  const [copied, setCopied] = useState(false);

  const exportToCSV = async () => {
    setIsExporting(true);
    try {
      const response = await fetch(`https://${projectId}.supabase.co/functions/v1/make-server-39c15382/waitlist/export`, {
        headers: {
          'Authorization': `Bearer ${publicAnonKey}`
        }
      });

      if (!response.ok) throw new Error('Failed to export data');
      
      const data = await response.json();
      setExportData(data.signups);

      // Create CSV content
      const headers = ['Name', 'Email', 'Phone', 'Location', 'Instagram', 'Bib Number', 'Signup Date', 'Referral Source'];
      const csvContent = [
        headers.join(','),
        ...data.signups.map((signup: any) => [
          `"${signup.name}"`,
          `"${signup.email}"`,
          `"${signup.phone}"`,
          `"${signup.location}"`,
          `"${signup.instagram || ''}"`,
          signup.bibNumber,
          `"${new Date(signup.signupDate).toLocaleString()}"`,
          `"${signup.referralSource}"`
        ].join(','))
      ].join('\n');

      // Download CSV
      const blob = new Blob([csvContent], { type: 'text/csv' });
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.style.display = 'none';
      a.href = url;
      a.download = `dash-waitlist-${new Date().toISOString().split('T')[0]}.csv`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);

    } catch (error) {
      console.error('Export failed:', error);
      alert('Export failed. Please try again.');
    } finally {
      setIsExporting(false);
    }
  };

  const webhookUrl = `https://${projectId}.supabase.co/functions/v1/make-server-39c15382/waitlist/export`;

  const copyWebhookUrl = async () => {
    try {
      await navigator.clipboard.writeText(webhookUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      console.error('Failed to copy:', error);
    }
  };

  return (
    <div className="bg-gray-900 rounded-xl p-6 border border-gray-700">
      <h3 className="text-white text-xl mb-4">Export Waitlist Data</h3>
      
      <div className="space-y-4">
        <div className="flex gap-3">
          <Button 
            onClick={exportToCSV}
            disabled={isExporting}
            className="bg-yellow-400 text-black hover:bg-yellow-500"
          >
            <Download className="w-4 h-4 mr-2" />
            {isExporting ? 'Exporting...' : 'Download CSV'}
          </Button>
          
          <Button 
            onClick={() => setShowInstructions(!showInstructions)}
            variant="outline"
            className="border-gray-600 text-gray-300"
          >
            <ExternalLink className="w-4 h-4 mr-2" />
            Google Sheets Setup
          </Button>
        </div>

        {showInstructions && (
          <div className="bg-gray-800 p-4 rounded-lg border border-gray-600">
            <h4 className="text-yellow-400 font-bold mb-3">Connect to Google Sheets</h4>
            <div className="space-y-3 text-sm text-gray-300">
              <p><strong>Step 1:</strong> Open Google Sheets and create a new spreadsheet</p>
              <p><strong>Step 2:</strong> Go to Extensions → Apps Script</p>
              <p><strong>Step 3:</strong> Replace the code with this webhook script:</p>
              
              <div className="bg-gray-900 p-3 rounded border relative">
                <code className="text-xs text-green-400 whitespace-pre">{`function fetchWaitlistData() {
  const url = '${webhookUrl}';
  const response = UrlFetchApp.fetch(url, {
    'headers': {
      'Authorization': 'Bearer ${publicAnonKey}'
    }
  });
  
  const data = JSON.parse(response.getContentText());
  const sheet = SpreadsheetApp.getActiveSheet();
  
  // Clear existing data
  sheet.clear();
  
  // Add headers
  const headers = ['Name', 'Email', 'Phone', 'Location', 'Instagram', 'Bib Number', 'Signup Date', 'Referral Source'];
  sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
  
  // Add data
  if (data.signups.length > 0) {
    const rows = data.signups.map(signup => [
      signup.name,
      signup.email,
      signup.phone,
      signup.location,
      signup.instagram || '',
      signup.bibNumber,
      new Date(signup.signupDate),
      signup.referralSource
    ]);
    
    sheet.getRange(2, 1, rows.length, headers.length).setValues(rows);
  }
}`}</code>
                <button
                  onClick={copyWebhookUrl}
                  className="absolute top-2 right-2 p-1 bg-gray-700 hover:bg-gray-600 rounded"
                >
                  {copied ? <Check className="w-3 h-3 text-green-400" /> : <Copy className="w-3 h-3 text-gray-400" />}
                </button>
              </div>
              
              <p><strong>Step 4:</strong> Save the script and set up a trigger to run it automatically (e.g., every hour)</p>
              <p><strong>Step 5:</strong> Run the function once to authorize permissions</p>
              
              <div className="bg-yellow-400/10 p-3 rounded border border-yellow-400/20 mt-3">
                <p className="text-yellow-400 text-xs">
                  <strong>💡 Pro Tip:</strong> Set up a time-based trigger in Apps Script to automatically sync data every hour or daily.
                </p>
              </div>
            </div>
          </div>
        )}

        {exportData.length > 0 && (
          <div className="text-gray-400 text-sm">
            ✅ Last export: {exportData.length} signups
          </div>
        )}
      </div>
    </div>
  );
}