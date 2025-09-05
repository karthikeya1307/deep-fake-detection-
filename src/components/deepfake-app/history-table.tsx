import Image from 'next/image';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { History, CheckCircle2, AlertTriangle } from 'lucide-react';

type Analysis = {
  image: string;
  result: string;
  timestamp: string;
};

interface HistoryTableProps {
  history: Analysis[];
}

const HistoryTable = ({ history }: HistoryTableProps) => {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center space-x-2">
            <History className="h-6 w-6" />
            <CardTitle>Analysis History</CardTitle>
        </div>
        <CardDescription>Here are the results of your analyses in this session.</CardDescription>
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-72 w-full rounded-md border">
          <Table>
            <TableHeader className="sticky top-0 bg-card">
              <TableRow>
                <TableHead className="w-[100px]">Preview</TableHead>
                <TableHead>Result</TableHead>
                <TableHead className="text-right">Time</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {history.length > 0 ? (
                history.map((item, index) => (
                  <TableRow key={index}>
                    <TableCell>
                      <Image
                        src={item.image}
                        alt={`History item ${index + 1}`}
                        width={64}
                        height={64}
                        className="rounded-md object-cover"
                      />
                    </TableCell>
                    <TableCell>
                       <Badge variant={item.result === 'Real' ? 'secondary' : 'destructive'}>
                         {item.result === 'Real' ? <CheckCircle2 className="mr-1 h-4 w-4" /> : <AlertTriangle className="mr-1 h-4 w-4" />}
                         {item.result}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">{item.timestamp}</TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={3} className="h-24 text-center text-muted-foreground">
                    No analysis history yet.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </ScrollArea>
      </CardContent>
    </Card>
  );
};

export default HistoryTable;
