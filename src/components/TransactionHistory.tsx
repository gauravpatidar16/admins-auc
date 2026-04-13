import * as React from 'react';
import { 
  Search, 
  Filter, 
  Download, 
  ArrowLeft, 
  MoreHorizontal, 
  Eye, 
  ExternalLink, 
  ChevronRight,
  Calendar as CalendarIcon,
  FileText,
  CreditCard,
  History
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { format } from 'date-fns';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from '@/components/ui/table';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { Calendar } from '@/components/ui/calendar';
import { ScrollArea } from '@/components/ui/scroll-area';

import { Account, Transaction, SearchFilters, AccountStatus, FundStatus } from '@/src/types';
import { mockAccounts, generateMockTransactions } from '@/src/lib/mock-data';
import { cn } from '@/lib/utils';

type DisplayMode = 'standard' | 'vendor' | 'description' | 'entry' | 'invoice';

export default function TransactionHistory() {
  const [searchFilters, setSearchFilters] = React.useState<SearchFilters>({});
  const [selectedAccount, setSelectedAccount] = React.useState<Account | null>(null);
  const [selectedTransactionId, setSelectedTransactionId] = React.useState<string | null>(null);
  const [transactions, setTransactions] = React.useState<Transaction[]>([]);
  const [displayMode, setDisplayMode] = React.useState<DisplayMode>('standard');
  const [isLoading, setIsLoading] = React.useState(false);
  const [queryType, setQueryType] = React.useState('account');

  const handleSearch = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    
    if (!searchFilters.accountNumber) return;

    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
      const account = mockAccounts.find(a => a.accountNumber === searchFilters.accountNumber) || mockAccounts[0];
      setSelectedAccount(account);
      setTransactions(generateMockTransactions(account.accountNumber));
      setIsLoading(false);
    }, 600);
  };

  const getStatusColor = (status: AccountStatus | FundStatus) => {
    switch (status) {
      case 'Active':
      case 'Available':
        return 'bg-emerald-500/10 text-emerald-600 border-emerald-200';
      case 'Closed':
      case 'Overdrawn':
        return 'bg-rose-500/10 text-rose-600 border-rose-200';
      case 'Frozen':
      case 'Restricted':
        return 'bg-amber-500/10 text-amber-600 border-amber-200';
      default:
        return 'bg-slate-500/10 text-slate-600 border-slate-200';
    }
  };

  return (
    <div className="min-h-screen bg-slate-50/50 p-6 font-sans">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Breadcrumbs */}
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href="#" className="flex items-center gap-1">
                <CreditCard className="w-4 h-4" /> Ledgers
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbLink href="#">Queries</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>Transaction History</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>

        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-slate-900">Transaction History</h1>
            <p className="text-slate-500 mt-1">Query and explore detailed ledger transactions.</p>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" className="h-9">
              <ArrowLeft className="w-4 h-4 mr-2" /> Back
            </Button>
            <Button variant="outline" size="sm" className="h-9">
              <Download className="w-4 h-4 mr-2" /> Export
            </Button>
          </div>
        </div>

        {/* Search & Filters Card */}
        <Card className="border-slate-200 shadow-sm overflow-hidden">
          <CardHeader className="bg-slate-50/50 border-b border-slate-200 py-4">
            <Tabs value={queryType} onValueChange={setQueryType} className="w-full">
              <TabsList className="bg-slate-200/50">
                <TabsTrigger value="account">Account Search</TabsTrigger>
                <TabsTrigger value="posting">Posting Number</TabsTrigger>
                <TabsTrigger value="batch">User Batch</TabsTrigger>
                <TabsTrigger value="reference">Reference</TabsTrigger>
              </TabsList>
            </Tabs>
          </CardHeader>
          <CardContent className="p-6">
            <form onSubmit={handleSearch} className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
              <div className="space-y-2">
                <label className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  {queryType === 'account' ? 'Account Number' : 
                   queryType === 'posting' ? 'Posting Number' :
                   queryType === 'batch' ? 'Batch Number' : 'Reference Number'}
                </label>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <Input 
                    placeholder="Enter value..." 
                    className="pl-10"
                    value={searchFilters.accountNumber || ''}
                    onChange={(e) => setSearchFilters({ ...searchFilters, accountNumber: e.target.value })}
                  />
                </div>
              </div>
              
              <div className="space-y-2">
                <label className="text-xs font-semibold uppercase tracking-wider text-slate-500">Date Range</label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button variant="outline" className="w-full justify-start text-left font-normal">
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {searchFilters.startDate ? format(searchFilters.startDate, "PPP") : <span>Pick a date</span>}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0">
                    <Calendar
                      mode="single"
                      selected={searchFilters.startDate}
                      onSelect={(date) => setSearchFilters({ ...searchFilters, startDate: date })}
                      initialFocus
                    />
                  </PopoverContent>
                </Popover>
              </div>

              <div className="flex gap-2 col-span-1 md:col-span-2">
                <Button type="submit" className="flex-1 bg-slate-900 hover:bg-slate-800 text-white">
                  Execute Query
                </Button>
                <Button variant="ghost" type="button" onClick={() => {
                  setSearchFilters({});
                  setSelectedAccount(null);
                  setTransactions([]);
                }}>
                  Clear
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>

        {/* Results Section */}
        <AnimatePresence mode="wait">
          {selectedAccount ? (
            <motion.div
              key="results"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-6"
            >
              {/* Account Info Header */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <Card className="border-slate-200">
                  <CardContent className="p-4 flex flex-col justify-center">
                    <p className="text-xs font-medium text-slate-500 uppercase tracking-tight">Account</p>
                    <p className="text-lg font-bold text-slate-900">{selectedAccount.accountNumber}</p>
                    <p className="text-sm text-slate-600 truncate">{selectedAccount.accountName}</p>
                  </CardContent>
                </Card>
                <Card className="border-slate-200">
                  <CardContent className="p-4 flex flex-col justify-center">
                    <p className="text-xs font-medium text-slate-500 uppercase tracking-tight">Type / Subtype</p>
                    <p className="text-lg font-bold text-slate-900">{selectedAccount.type}</p>
                    <p className="text-sm text-slate-600">{selectedAccount.subtype}</p>
                  </CardContent>
                </Card>
                <Card className="border-slate-200">
                  <CardContent className="p-4 flex flex-col justify-center">
                    <p className="text-xs font-medium text-slate-500 uppercase tracking-tight">Status</p>
                    <div className="mt-1">
                      <Badge variant="outline" className={cn("font-semibold", getStatusColor(selectedAccount.status))}>
                        {selectedAccount.status}
                      </Badge>
                    </div>
                  </CardContent>
                </Card>
                <Card className="border-slate-200">
                  <CardContent className="p-4 flex flex-col justify-center">
                    <p className="text-xs font-medium text-slate-500 uppercase tracking-tight">Fund Status</p>
                    <div className="mt-1">
                      <Badge variant="outline" className={cn("font-semibold", getStatusColor(selectedAccount.fundStatus))}>
                        {selectedAccount.fundStatus}
                      </Badge>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Transactions Table Card */}
              <Card className="border-slate-200 shadow-sm">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 py-4 border-b border-slate-100">
                  <CardTitle className="text-lg font-semibold">Transaction List</CardTitle>
                  <div className="flex items-center gap-2">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="outline" size="sm">
                          <Eye className="w-4 h-4 mr-2" /> Display: {displayMode.charAt(0).toUpperCase() + displayMode.slice(1)}
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end" className="w-48">
                        <DropdownMenuLabel>View Mode</DropdownMenuLabel>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem onClick={() => setDisplayMode('standard')}>Standard View</DropdownMenuItem>
                        <DropdownMenuItem onClick={() => setDisplayMode('vendor')}>Vendor Info</DropdownMenuItem>
                        <DropdownMenuItem onClick={() => setDisplayMode('description')}>Description</DropdownMenuItem>
                        <DropdownMenuItem onClick={() => setDisplayMode('entry')}>Entry Name</DropdownMenuItem>
                        <DropdownMenuItem onClick={() => setDisplayMode('invoice')}>Invoice / Check</DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>

                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="outline" size="sm">
                          <Filter className="w-4 h-4 mr-2" /> Actions
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end" className="w-56">
                        <DropdownMenuLabel>Restrict To</DropdownMenuLabel>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem>Accounts Payable (AP)</DropdownMenuItem>
                        <DropdownMenuItem>Purchase Orders (PO)</DropdownMenuItem>
                        <DropdownMenuItem>Journal Entries (JE)</DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuLabel>Related Queries</DropdownMenuLabel>
                        <DropdownMenuItem>Account Balance Inquiry</DropdownMenuItem>
                        <DropdownMenuItem>In-Process Transactions</DropdownMenuItem>
                        <DropdownMenuItem>Unposted Transactions</DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </CardHeader>
                <CardContent className="p-0">
                  <ScrollArea className="h-[500px]">
                    <Table>
                      <TableHeader className="bg-slate-50/50 sticky top-0 z-10 shadow-sm">
                        <TableRow className="hover:bg-transparent border-b border-slate-200">
                          <TableHead className="w-[120px]">Date</TableHead>
                          <TableHead>Reference</TableHead>
                          <TableHead className="text-center">Line</TableHead>
                          <TableHead>GL Line</TableHead>
                          <TableHead>Code</TableHead>
                          
                          {displayMode === 'standard' && (
                            <>
                              <TableHead>User Batch</TableHead>
                              <TableHead>Posting #</TableHead>
                            </>
                          )}
                          
                          {displayMode === 'vendor' && <TableHead>Vendor</TableHead>}
                          {displayMode === 'description' && <TableHead>Description</TableHead>}
                          {displayMode === 'entry' && <TableHead>Entry Name</TableHead>}
                          {displayMode === 'invoice' && (
                            <>
                              <TableHead>Invoice #</TableHead>
                              <TableHead>Check #</TableHead>
                            </>
                          )}
                          
                          <TableHead className="text-right">Amount</TableHead>
                          <TableHead className="w-[50px]"></TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {transactions.map((tx) => (
                          <TableRow 
                            key={tx.id} 
                            onClick={() => setSelectedTransactionId(tx.id === selectedTransactionId ? null : tx.id)}
                            className={cn(
                              "transition-all cursor-pointer group relative",
                              selectedTransactionId === tx.id 
                                ? "bg-slate-900 text-white hover:bg-slate-800" 
                                : "hover:bg-slate-50"
                            )}
                          >
                            {selectedTransactionId === tx.id && (
                              <motion.div 
                                layoutId="active-indicator"
                                className="absolute left-0 top-0 bottom-0 w-1 bg-blue-500 z-20"
                              />
                            )}
                            <TableCell className={cn(
                              "font-mono text-xs",
                              selectedTransactionId === tx.id ? "text-slate-300" : "text-slate-500"
                            )}>
                              {tx.date}
                            </TableCell>
                            <TableCell className={cn(
                              "font-medium",
                              selectedTransactionId === tx.id ? "text-white" : "text-slate-900"
                            )}>
                              {tx.referenceNumber}
                            </TableCell>
                            <TableCell className={cn(
                              "text-center",
                              selectedTransactionId === tx.id ? "text-slate-300" : "text-slate-500"
                            )}>
                              {tx.lineNumber}
                            </TableCell>
                            <TableCell className={cn(
                              "text-xs",
                              selectedTransactionId === tx.id ? "text-slate-400" : "text-slate-500"
                            )}>
                              {tx.glLineNumber}
                            </TableCell>
                            <TableCell>
                              <Badge 
                                variant="secondary" 
                                className={cn(
                                  "border-none text-[10px]",
                                  selectedTransactionId === tx.id 
                                    ? "bg-slate-700 text-slate-200" 
                                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                                )}
                              >
                                {tx.transactionCode}
                              </Badge>
                            </TableCell>

                            {displayMode === 'standard' && (
                              <>
                                <TableCell className={cn(
                                  "text-xs",
                                  selectedTransactionId === tx.id ? "text-slate-400" : "text-slate-500"
                                )}>{tx.userBatch}</TableCell>
                                <TableCell className={cn(
                                  "text-xs",
                                  selectedTransactionId === tx.id ? "text-slate-400" : "text-slate-500"
                                )}>{tx.postingNumber}</TableCell>
                              </>
                            )}

                            {displayMode === 'vendor' && (
                              <TableCell className={cn(
                                "font-medium",
                                selectedTransactionId === tx.id ? "text-slate-200" : "text-slate-700"
                              )}>
                                {tx.vendor || '—'}
                              </TableCell>
                            )}
                            
                            {displayMode === 'description' && (
                              <TableCell className={cn(
                                "text-sm truncate max-w-[200px]",
                                selectedTransactionId === tx.id ? "text-slate-300" : "text-slate-600"
                              )}>
                                {tx.description}
                              </TableCell>
                            )}

                            {displayMode === 'entry' && (
                              <TableCell className={cn(
                                "text-sm",
                                selectedTransactionId === tx.id ? "text-slate-300" : "text-slate-600"
                              )}>
                                {tx.entryName}
                              </TableCell>
                            )}

                            {displayMode === 'invoice' && (
                              <>
                                <TableCell className={cn(
                                  "text-xs",
                                  selectedTransactionId === tx.id ? "text-slate-400" : "text-slate-600"
                                )}>{tx.invoiceNumber || '—'}</TableCell>
                                <TableCell className={cn(
                                  "text-xs",
                                  selectedTransactionId === tx.id ? "text-slate-400" : "text-slate-600"
                                )}>{tx.checkNumber || '—'}</TableCell>
                              </>
                            )}

                            <TableCell className={cn(
                              "text-right font-mono font-semibold",
                              tx.amount < 0 
                                ? (selectedTransactionId === tx.id ? "text-rose-400" : "text-rose-600")
                                : (selectedTransactionId === tx.id ? "text-emerald-400" : "text-slate-900")
                            )}>
                              {tx.amount.toLocaleString('en-US', { style: 'currency', currency: 'USD' })}
                            </TableCell>
                            <TableCell>
                              <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                  <Button 
                                    variant="ghost" 
                                    size="icon" 
                                    className={cn(
                                      "h-8 w-8 transition-opacity",
                                      selectedTransactionId === tx.id ? "opacity-100 text-white hover:bg-slate-700" : "opacity-0 group-hover:opacity-100"
                                    )}
                                    onClick={(e) => e.stopPropagation()}
                                  >
                                    <MoreHorizontal className="w-4 h-4" />
                                  </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent align="end">
                                  <DropdownMenuItem className="flex items-center gap-2">
                                    <Eye className="w-4 h-4" /> View Source
                                  </DropdownMenuItem>
                                  <DropdownMenuItem className="flex items-center gap-2">
                                    <History className="w-4 h-4" /> Drill Down
                                  </DropdownMenuItem>
                                  <DropdownMenuItem className="flex items-center gap-2">
                                    <ExternalLink className="w-4 h-4" /> Go To Module
                                  </DropdownMenuItem>
                                </DropdownMenuContent>
                              </DropdownMenu>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </ScrollArea>
                  <div className="p-4 border-t border-slate-100 flex items-center justify-between bg-slate-50/30">
                    <p className="text-xs text-slate-500">
                      Showing <span className="font-semibold text-slate-700">{transactions.length}</span> transactions
                    </p>
                    <div className="flex items-center gap-2">
                      <Button variant="outline" size="sm" disabled>Previous</Button>
                      <Button variant="outline" size="sm" disabled>Next</Button>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Transaction Actions Panel */}
              <AnimatePresence>
                {selectedTransactionId && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="overflow-hidden"
                  >
                    <Card className="border-blue-200 bg-blue-50/30 shadow-md">
                      <CardHeader className="py-4 border-b border-blue-100">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
                              <CreditCard className="w-5 h-5" />
                            </div>
                            <div>
                              <CardTitle className="text-base font-bold text-slate-900">
                                Transaction Actions
                              </CardTitle>
                              <p className="text-xs text-slate-500">
                                Selected: {transactions.find(t => t.id === selectedTransactionId)?.referenceNumber}
                              </p>
                            </div>
                          </div>
                          <Button 
                            variant="ghost" 
                            size="sm" 
                            onClick={() => setSelectedTransactionId(null)}
                            className="text-slate-400 hover:text-slate-600"
                          >
                            Deselect
                          </Button>
                        </div>
                      </CardHeader>
                      <CardContent className="p-6">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                          {/* Transaction Specific Actions */}
                          <div className="space-y-4">
                            <h4 className="text-xs font-bold uppercase tracking-widest text-slate-400">Transaction Exploration</h4>
                            <div className="grid gap-2">
                              <Button variant="outline" className="justify-start h-11 border-slate-200 bg-white hover:bg-blue-50 hover:border-blue-300 hover:text-blue-700 transition-all group">
                                <Eye className="w-4 h-4 mr-3 text-slate-400 group-hover:text-blue-500" />
                                <div className="text-left">
                                  <div className="text-sm font-semibold">View Source</div>
                                  <div className="text-[10px] text-slate-500">Redirect to {
                                    transactions.find(t => t.id === selectedTransactionId)?.type === 'PO' ? 'PO Query' :
                                    transactions.find(t => t.id === selectedTransactionId)?.type === 'AP' ? 'Voucher Screen' : 'Journal History'
                                  }</div>
                                </div>
                              </Button>
                              <Button variant="outline" className="justify-start h-11 border-slate-200 bg-white hover:bg-blue-50 hover:border-blue-300 hover:text-blue-700 transition-all group">
                                <History className="w-4 h-4 mr-3 text-slate-400 group-hover:text-blue-500" />
                                <div className="text-left">
                                  <div className="text-sm font-semibold">Drill Down</div>
                                  <div className="text-[10px] text-slate-500">View detailed transaction breakdown</div>
                                </div>
                              </Button>
                              <Button variant="outline" className="justify-start h-11 border-slate-200 bg-white hover:bg-blue-50 hover:border-blue-300 hover:text-blue-700 transition-all group">
                                <ExternalLink className="w-4 h-4 mr-3 text-slate-400 group-hover:text-blue-500" />
                                <div className="text-left">
                                  <div className="text-sm font-semibold">Go To</div>
                                  <div className="text-[10px] text-slate-500">Navigate to related modules</div>
                                </div>
                              </Button>
                            </div>
                          </div>

                          {/* Related Queries */}
                          <div className="space-y-4">
                            <h4 className="text-xs font-bold uppercase tracking-widest text-slate-400">Related Queries</h4>
                            <div className="grid gap-2">
                              <Button variant="outline" className="justify-start h-11 border-slate-200 bg-white hover:bg-blue-50 hover:border-blue-300 hover:text-blue-700 transition-all group">
                                <Filter className="w-4 h-4 mr-3 text-slate-400 group-hover:text-blue-500" />
                                <div className="text-left">
                                  <div className="text-sm font-semibold">Account Balance Inquiry</div>
                                  <div className="text-[10px] text-slate-500">Retain account context</div>
                                </div>
                              </Button>
                              <Button variant="outline" className="justify-start h-11 border-slate-200 bg-white hover:bg-blue-50 hover:border-blue-300 hover:text-blue-700 transition-all group">
                                <History className="w-4 h-4 mr-3 text-slate-400 group-hover:text-blue-500" />
                                <div className="text-left">
                                  <div className="text-sm font-semibold">In-Process Transactions</div>
                                  <div className="text-[10px] text-slate-500">View pending ledger items</div>
                                </div>
                              </Button>
                              <Button variant="outline" className="justify-start h-11 border-slate-200 bg-white hover:bg-blue-50 hover:border-blue-300 hover:text-blue-700 transition-all group">
                                <FileText className="w-4 h-4 mr-3 text-slate-400 group-hover:text-blue-500" />
                                <div className="text-left">
                                  <div className="text-sm font-semibold">Unposted Transactions</div>
                                  <div className="text-[10px] text-slate-500">View transactions awaiting posting</div>
                                </div>
                              </Button>
                            </div>
                          </div>

                          {/* Reporting & Export */}
                          <div className="space-y-4">
                            <h4 className="text-xs font-bold uppercase tracking-widest text-slate-400">Reporting & Export</h4>
                            <div className="grid gap-2">
                              <Button variant="outline" className="justify-start h-11 border-slate-200 bg-white hover:bg-blue-50 hover:border-blue-300 hover:text-blue-700 transition-all group">
                                <Download className="w-4 h-4 mr-3 text-slate-400 group-hover:text-blue-500" />
                                <div className="text-left">
                                  <div className="text-sm font-semibold">Excel Export</div>
                                  <div className="text-[10px] text-slate-500">Download current view</div>
                                </div>
                              </Button>
                              <Button variant="outline" className="justify-start h-11 border-slate-200 bg-white hover:bg-blue-50 hover:border-blue-300 hover:text-blue-700 transition-all group">
                                <CalendarIcon className="w-4 h-4 mr-3 text-slate-400 group-hover:text-blue-500" />
                                <div className="text-left">
                                  <div className="text-sm font-semibold">Excel by Date</div>
                                  <div className="text-[10px] text-slate-500">Export filtered dataset</div>
                                </div>
                              </Button>
                              {transactions.find(t => t.id === selectedTransactionId)?.type === 'PO' && (
                                <Button variant="outline" className="justify-start h-11 border-blue-200 bg-blue-50/50 hover:bg-blue-100 hover:border-blue-400 hover:text-blue-800 transition-all group">
                                  <FileText className="w-4 h-4 mr-3 text-blue-500 group-hover:text-blue-600" />
                                  <div className="text-left">
                                    <div className="text-sm font-semibold">PO Report</div>
                                    <div className="text-[10px] text-blue-600">Generate Purchase Order report</div>
                                  </div>
                                </Button>
                              )}
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Conditional PO Actions */}
              {transactions.some(t => t.type === 'PO') && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex justify-end gap-3"
                >
                  <Button variant="secondary" className="bg-blue-50 text-blue-700 hover:bg-blue-100 border-blue-200">
                    <FileText className="w-4 h-4 mr-2" /> Purchase Order Report
                  </Button>
                  <Button variant="secondary" className="bg-blue-50 text-blue-700 hover:bg-blue-100 border-blue-200">
                    <ChevronRight className="w-4 h-4 mr-2" /> Open PO Inquiry
                  </Button>
                </motion.div>
              )}
            </motion.div>
          ) : (
            <motion.div
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex flex-col items-center justify-center py-24 text-center space-y-4 bg-white border border-dashed border-slate-300 rounded-xl"
            >
              <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center">
                <Search className="w-8 h-8 text-slate-400" />
              </div>
              <div className="max-w-xs">
                <h3 className="text-lg font-semibold text-slate-900">No Query Executed</h3>
                <p className="text-sm text-slate-500 mt-1">
                  Enter an account number or other search criteria above to view transaction history.
                </p>
              </div>
              <div className="flex flex-wrap justify-center gap-2 pt-2">
                {mockAccounts.map(acc => (
                  <Button 
                    key={acc.accountNumber}
                    variant="outline" 
                    size="sm" 
                    className="text-xs h-8"
                    onClick={() => {
                      setSearchFilters({ accountNumber: acc.accountNumber });
                      // Trigger search manually
                      const account = acc;
                      setSelectedAccount(account);
                      setTransactions(generateMockTransactions(account.accountNumber));
                    }}
                  >
                    Try {acc.accountNumber}
                  </Button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
