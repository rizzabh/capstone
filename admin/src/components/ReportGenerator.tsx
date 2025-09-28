"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { 
  Download, 
  FileSpreadsheet, 
  FileText, 
  Mail, 
  Calendar,
  TrendingUp,
  Users,
  ShoppingCart,
  DollarSign,
  Package
} from "lucide-react";
import { format } from "date-fns";

interface ReportConfig {
  type: string;
  format: string;
  includeCharts: boolean;
  includeDetails: boolean;
  emailReport: boolean;
  schedule: string;
}

const ReportGenerator = () => {
  const [config, setConfig] = useState<ReportConfig>({
    type: "",
    format: "json",
    includeCharts: true,
    includeDetails: true,
    emailReport: false,
    schedule: "none"
  });
  const [isGenerating, setIsGenerating] = useState(false);
  const [progress, setProgress] = useState(0);

  const reportTypes = [
    { 
      value: "sales", 
      label: "Sales Report", 
      icon: DollarSign,
      description: "Revenue, orders, and sales performance metrics"
    },
    { 
      value: "products", 
      label: "Product Performance", 
      icon: ShoppingCart,
      description: "Product views, sales, and inventory analytics"
    },
    { 
      value: "users", 
      label: "User Analytics", 
      icon: Users,
      description: "User engagement, growth, and demographic data"
    },
    { 
      value: "inventory", 
      label: "Inventory Report", 
      icon: Package,
      description: "Stock levels, turnover, and supply chain metrics"
    },
  ];

  const formatOptions = [
    { value: "json", label: "JSON", icon: FileText },
    { value: "csv", label: "CSV", icon: FileSpreadsheet },
    { value: "pdf", label: "PDF", icon: FileText },
    { value: "excel", label: "Excel", icon: FileSpreadsheet },
  ];

  const scheduleOptions = [
    { value: "none", label: "One-time" },
    { value: "daily", label: "Daily" },
    { value: "weekly", label: "Weekly" },
    { value: "monthly", label: "Monthly" },
  ];

  const handleGenerateReport = async () => {
    if (!config.type) {
      alert("Please select a report type");
      return;
    }

    setIsGenerating(true);
    setProgress(0);

    // Simulate report generation with progress
    const progressInterval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          return 100;
        }
        return prev + 10;
      });
    }, 200);

    setTimeout(() => {
      clearInterval(progressInterval);
      setProgress(100);
      
      // Generate and download report
      const reportData = generateAdvancedReportData(config);
      downloadAdvancedReport(reportData, config);
      
      setTimeout(() => {
        setIsGenerating(false);
        setProgress(0);
      }, 1000);
    }, 2500);
  };

  const generateAdvancedReportData = (config: ReportConfig) => {
    const baseData = {
      reportType: config.type,
      format: config.format,
      generatedAt: new Date().toISOString(),
      includeCharts: config.includeCharts,
      includeDetails: config.includeDetails,
      metadata: {
        generatedBy: "Capstone Project - E-commerce ERP",
        version: "1.0.0",
        timezone: "UTC+5:30",
        project: "Final Year Engineering Project"
      }
    };

    const detailedData = {
      sales: {
        summary: {
          totalRevenue: "$125,430.50",
          totalOrders: 456,
          averageOrderValue: "$275.07",
          growthRate: "+15.3%"
        },
        breakdown: {
          byCategory: [
            { category: "Electronics", revenue: "$67,230", orders: 234 },
            { category: "Clothing", revenue: "$34,560", orders: 156 },
            { category: "Home & Garden", revenue: "$23,640", orders: 66 }
          ],
          byRegion: [
            { region: "North America", revenue: "$56,780", percentage: 45.3 },
            { region: "Europe", revenue: "$38,920", percentage: 31.0 },
            { region: "Asia Pacific", revenue: "$29,730", percentage: 23.7 }
          ]
        },
        trends: {
          dailyAverage: "$4,180",
          peakDay: "Friday",
          seasonality: "Q4 shows 23% higher sales"
        }
      },
      products: {
        summary: {
          totalProducts: 1247,
          activeProducts: 1189,
          outOfStock: 23,
          lowStock: 35
        },
        topPerformers: [
          { name: "Wireless Headphones Pro", sales: 234, revenue: "$23,400", rating: 4.8 },
          { name: "Smart Fitness Watch", sales: 189, revenue: "$18,900", rating: 4.6 },
          { name: "Bluetooth Speaker", sales: 156, revenue: "$15,600", rating: 4.7 }
        ],
        categories: [
          { name: "Electronics", products: 456, avgRating: 4.5, totalSales: "$89,340" },
          { name: "Fashion", products: 234, avgRating: 4.3, totalSales: "$45,670" },
          { name: "Home", products: 189, avgRating: 4.4, totalSales: "$34,520" }
        ]
      },
      users: {
        summary: {
          totalUsers: 12847,
          activeUsers: 8934,
          newUsers: 456,
          retentionRate: "78.5%"
        },
        demographics: {
          ageGroups: [
            { range: "18-25", count: 3456, percentage: 26.9 },
            { range: "26-35", count: 4567, percentage: 35.5 },
            { range: "36-45", count: 2890, percentage: 22.5 },
            { range: "46+", count: 1934, percentage: 15.1 }
          ],
          geography: [
            { country: "United States", users: 4567, percentage: 35.5 },
            { country: "United Kingdom", users: 2345, percentage: 18.3 },
            { country: "Canada", users: 1890, percentage: 14.7 }
          ]
        },
        engagement: {
          avgSessionDuration: "12m 34s",
          bounceRate: "23.4%",
          pagesPerSession: 4.2
        }
      },
      inventory: {
        summary: {
          totalItems: 15647,
          totalValue: "$1,234,567",
          lowStockAlerts: 45,
          reorderRequired: 23
        },
        turnover: {
          fastMoving: [
            { item: "Wireless Earbuds", turnoverRate: 12.3, stock: 234 },
            { item: "Phone Cases", turnoverRate: 8.7, stock: 456 },
            { item: "Charging Cables", turnoverRate: 7.9, stock: 789 }
          ],
          slowMoving: [
            { item: "Vintage Cameras", turnoverRate: 0.8, stock: 12 },
            { item: "Specialty Tools", turnoverRate: 1.2, stock: 34 }
          ]
        },
        alerts: [
          { item: "iPhone 15 Cases", currentStock: 5, reorderLevel: 20, status: "critical" },
          { item: "Laptop Stands", currentStock: 12, reorderLevel: 25, status: "warning" }
        ]
      }
    };

    return {
      ...baseData,
      data: detailedData[config.type as keyof typeof detailedData] || {}
    };
  };

  const downloadAdvancedReport = (data: any, config: ReportConfig) => {
    let content: string;
    let mimeType: string;
    let extension: string;

    switch (config.format) {
      case "csv":
        content = convertToCSV(data);
        mimeType = "text/csv";
        extension = "csv";
        break;
      case "pdf":
        content = generatePDFContent(data);
        mimeType = "application/pdf";
        extension = "pdf";
        break;
      case "excel":
        content = JSON.stringify(data, null, 2); // Simplified for demo
        mimeType = "application/vnd.ms-excel";
        extension = "xlsx";
        break;
      default:
        content = JSON.stringify(data, null, 2);
        mimeType = "application/json";
        extension = "json";
    }

    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${config.type}-report-${format(new Date(), "yyyy-MM-dd")}.${extension}`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const convertToCSV = (data: any) => {
    // Simplified CSV conversion for demo
    const headers = Object.keys(data.data.summary || {});
    const values = Object.values(data.data.summary || {});
    return `${headers.join(",")}\n${values.join(",")}`;
  };

  const generatePDFContent = (data: any) => {
    // Simplified PDF content for demo
    return `PDF Report: ${data.reportType}\nGenerated: ${data.generatedAt}\n\nData: ${JSON.stringify(data.data, null, 2)}`;
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <TrendingUp className="h-5 w-5" />
          Advanced Report Generator
        </CardTitle>
        <CardDescription>
          Configure and generate detailed business reports with custom formatting
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Report Type Selection */}
        <div className="space-y-3">
          <label className="text-sm font-medium">Report Type</label>
          <div className="grid gap-3 md:grid-cols-2">
            {reportTypes.map((type) => {
              const Icon = type.icon;
              return (
                <Card 
                  key={type.value} 
                  className={`cursor-pointer transition-all ${
                    config.type === type.value 
                      ? "ring-2 ring-primary bg-primary/5" 
                      : "hover:shadow-md"
                  }`}
                  onClick={() => setConfig(prev => ({ ...prev, type: type.value }))}
                >
                  <CardContent className="p-4">
                    <div className="flex items-start gap-3">
                      <Icon className="h-5 w-5 text-primary mt-0.5" />
                      <div>
                        <h4 className="font-medium">{type.label}</h4>
                        <p className="text-xs text-muted-foreground mt-1">
                          {type.description}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Format Selection */}
        <div className="space-y-3">
          <label className="text-sm font-medium">Export Format</label>
          <Select value={config.format} onValueChange={(value) => setConfig(prev => ({ ...prev, format: value }))}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {formatOptions.map((format) => (
                <SelectItem key={format.value} value={format.value}>
                  <div className="flex items-center gap-2">
                    <format.icon className="h-4 w-4" />
                    {format.label}
                  </div>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Options */}
        <div className="space-y-4">
          <label className="text-sm font-medium">Report Options</label>
          <div className="space-y-3">
            <div className="flex items-center space-x-2">
              <Checkbox 
                id="charts" 
                checked={config.includeCharts}
                onCheckedChange={(checked) => setConfig(prev => ({ ...prev, includeCharts: !!checked }))}
              />
              <label htmlFor="charts" className="text-sm">Include charts and visualizations</label>
            </div>
            <div className="flex items-center space-x-2">
              <Checkbox 
                id="details" 
                checked={config.includeDetails}
                onCheckedChange={(checked) => setConfig(prev => ({ ...prev, includeDetails: !!checked }))}
              />
              <label htmlFor="details" className="text-sm">Include detailed breakdowns</label>
            </div>
            <div className="flex items-center space-x-2">
              <Checkbox 
                id="email" 
                checked={config.emailReport}
                onCheckedChange={(checked) => setConfig(prev => ({ ...prev, emailReport: !!checked }))}
              />
              <label htmlFor="email" className="text-sm">Email report when ready</label>
            </div>
          </div>
        </div>

        {/* Schedule */}
        <div className="space-y-3">
          <label className="text-sm font-medium">Schedule</label>
          <Select value={config.schedule} onValueChange={(value) => setConfig(prev => ({ ...prev, schedule: value }))}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {scheduleOptions.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Progress */}
        {isGenerating && (
          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span>Generating report...</span>
              <span>{progress}%</span>
            </div>
            <Progress value={progress} className="w-full" />
          </div>
        )}

        {/* Generate Button */}
        <div className="flex justify-end gap-3">
          <Button variant="outline" disabled={isGenerating}>
            <Calendar className="h-4 w-4 mr-2" />
            Schedule
          </Button>
          <Button 
            onClick={handleGenerateReport} 
            disabled={isGenerating || !config.type}
            className="flex items-center gap-2"
          >
            <Download className="h-4 w-4" />
            {isGenerating ? "Generating..." : "Generate Report"}
          </Button>
        </div>

        {/* Report Preview */}
        {config.type && (
          <div className="mt-6 p-4 bg-muted/50 rounded-lg">
            <h4 className="font-medium mb-2">Report Preview</h4>
            <div className="flex flex-wrap gap-2">
              <Badge variant="secondary">{reportTypes.find(t => t.value === config.type)?.label}</Badge>
              <Badge variant="outline">{config.format.toUpperCase()}</Badge>
              {config.includeCharts && <Badge variant="outline">Charts</Badge>}
              {config.includeDetails && <Badge variant="outline">Detailed</Badge>}
              {config.emailReport && <Badge variant="outline">Email</Badge>}
              {config.schedule !== "none" && <Badge variant="outline">{config.schedule}</Badge>}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default ReportGenerator;
