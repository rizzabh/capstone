"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { CalendarIcon, Download, FileText, BarChart3, Users, ShoppingCart, DollarSign } from "lucide-react";
import { format } from "date-fns";
import { cn } from "@/lib/utils";
import ReportGenerator from "@/components/ReportGenerator";

const ReportsPage = () => {
  const [reportType, setReportType] = useState<string>("");
  const [dateFrom, setDateFrom] = useState<Date>();
  const [dateTo, setDateTo] = useState<Date>();
  const [isGenerating, setIsGenerating] = useState(false);

  const reportTypes = [
    { value: "sales", label: "Sales Report", icon: DollarSign },
    { value: "products", label: "Product Performance", icon: ShoppingCart },
    { value: "users", label: "User Analytics", icon: Users },
    { value: "inventory", label: "Inventory Report", icon: BarChart3 },
  ];

  const handleGenerateReport = async () => {
    if (!reportType || !dateFrom || !dateTo) {
      alert("Please select report type and date range");
      return;
    }

    setIsGenerating(true);
    
    // Simulate report generation
    setTimeout(() => {
      // Create mock data based on report type
      const reportData = generateMockReportData(reportType, dateFrom, dateTo);
      downloadReport(reportData, reportType);
      setIsGenerating(false);
    }, 2000);
  };

  const generateMockReportData = (type: string, from: Date, to: Date) => {
    const data = {
      reportType: type,
      dateRange: `${format(from, "PPP")} - ${format(to, "PPP")}`,
      generatedAt: new Date().toISOString(),
    };

    switch (type) {
      case "sales":
        return {
          ...data,
          totalSales: "$45,230.50",
          totalOrders: 156,
          averageOrderValue: "$290.07",
          topProducts: [
            { name: "Wireless Headphones", sales: "$8,450" },
            { name: "Smart Watch", sales: "$6,230" },
            { name: "Laptop Stand", sales: "$4,890" },
          ],
        };
      case "products":
        return {
          ...data,
          totalProducts: 89,
          outOfStock: 5,
          lowStock: 12,
          topPerformers: [
            { name: "Wireless Headphones", views: 1250, sales: 45 },
            { name: "Smart Watch", views: 980, sales: 32 },
            { name: "Laptop Stand", views: 756, sales: 28 },
          ],
        };
      case "users":
        return {
          ...data,
          totalUsers: 1247,
          newUsers: 89,
          activeUsers: 456,
          userGrowth: "+12.5%",
          topRegions: [
            { region: "North America", users: 567 },
            { region: "Europe", users: 423 },
            { region: "Asia", users: 257 },
          ],
        };
      case "inventory":
        return {
          ...data,
          totalItems: 1456,
          lowStockItems: 23,
          outOfStockItems: 8,
          totalValue: "$234,567",
          categories: [
            { name: "Electronics", items: 456, value: "$123,456" },
            { name: "Clothing", items: 234, value: "$67,890" },
            { name: "Home & Garden", items: 123, value: "$43,221" },
          ],
        };
      default:
        return data;
    }
  };

  const downloadReport = (data: any, type: string) => {
    const reportContent = JSON.stringify(data, null, 2);
    const blob = new Blob([reportContent], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${type}-report-${format(new Date(), "yyyy-MM-dd")}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6 p-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Reports</h1>
        <p className="text-muted-foreground">
          Generate and download various business reports
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {reportTypes.map((type) => {
          const Icon = type.icon;
          return (
            <Card key={type.value} className="cursor-pointer hover:shadow-md transition-shadow">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">{type.label}</CardTitle>
                <Icon className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <p className="text-xs text-muted-foreground">
                  Generate detailed {type.label.toLowerCase()}
                </p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileText className="h-5 w-5" />
            Generate Report
          </CardTitle>
          <CardDescription>
            Select report type and date range to generate a comprehensive report
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 md:grid-cols-3">
            <div className="space-y-2">
              <label className="text-sm font-medium">Report Type</label>
              <Select value={reportType} onValueChange={setReportType}>
                <SelectTrigger>
                  <SelectValue placeholder="Select report type" />
                </SelectTrigger>
                <SelectContent>
                  {reportTypes.map((type) => (
                    <SelectItem key={type.value} value={type.value}>
                      {type.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">From Date</label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className={cn(
                      "w-full justify-start text-left font-normal",
                      !dateFrom && "text-muted-foreground"
                    )}
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {dateFrom ? format(dateFrom, "PPP") : "Pick a date"}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0">
                  <Calendar
                    mode="single"
                    selected={dateFrom}
                    onSelect={setDateFrom}
                    initialFocus
                  />
                </PopoverContent>
              </Popover>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">To Date</label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className={cn(
                      "w-full justify-start text-left font-normal",
                      !dateTo && "text-muted-foreground"
                    )}
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {dateTo ? format(dateTo, "PPP") : "Pick a date"}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0">
                  <Calendar
                    mode="single"
                    selected={dateTo}
                    onSelect={setDateTo}
                    initialFocus
                  />
                </PopoverContent>
              </Popover>
            </div>
          </div>

          <div className="flex justify-end">
            <Button 
              onClick={handleGenerateReport} 
              disabled={isGenerating || !reportType || !dateFrom || !dateTo}
              className="flex items-center gap-2"
            >
              <Download className="h-4 w-4" />
              {isGenerating ? "Generating..." : "Generate Report"}
            </Button>
          </div>
        </CardContent>
      </Card>

      <ReportGenerator />

      <Card>
        <CardHeader>
          <CardTitle>Recent Reports</CardTitle>
          <CardDescription>
            Your recently generated reports
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {[
              { name: "Sales Report - December 2024", date: "2024-12-28", type: "Sales" },
              { name: "User Analytics - Q4 2024", date: "2024-12-25", type: "Users" },
              { name: "Product Performance - November", date: "2024-11-30", type: "Products" },
            ].map((report, index) => (
              <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                <div className="flex items-center gap-3">
                  <FileText className="h-4 w-4 text-muted-foreground" />
                  <div>
                    <p className="font-medium">{report.name}</p>
                    <p className="text-sm text-muted-foreground">Generated on {report.date}</p>
                  </div>
                </div>
                <Button variant="outline" size="sm">
                  <Download className="h-4 w-4 mr-2" />
                  Download
                </Button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ReportsPage;
