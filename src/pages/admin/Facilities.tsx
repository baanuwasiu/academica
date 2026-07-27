import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Plus, Home, Bus } from "lucide-react";

const routes = [
  { name: "Ikeja Loop", stops: 6, driver: "Mr. Sunday Bello", capacity: 40, used: 34 },
  { name: "Lekki Route", stops: 8, driver: "Mr. Musa Idris", capacity: 40, used: 39 },
  { name: "Surulere Route", stops: 5, driver: "Mr. Kola Adeoye", capacity: 30, used: 22 },
  { name: "Yaba Express", stops: 7, driver: "Mrs. Halima Zubair", capacity: 35, used: 28 },
];
const hostels = [
  { name: "Nightingale House (Girls)", warden: "Mrs. Adeola Sanni", capacity: 120, occupied: 108 },
  { name: "Falcon House (Boys)", warden: "Mr. Bala Idris", capacity: 120, occupied: 95 },
  { name: "Eagles House (Girls)", warden: "Mrs. Chika Okoro", capacity: 80, occupied: 74 },
];

const Facilities = () => (
  <div className="space-y-6">
    <div className="flex flex-col sm:flex-row justify-between gap-3">
      <div><h2 className="text-3xl font-bold">Transport &amp; Hostel</h2><p className="text-muted-foreground mt-1">Bus routes, assignments, and hostel allocation</p></div>
    </div>

    <Tabs defaultValue="routes" className="space-y-6">
      <TabsList><TabsTrigger value="routes">Routes</TabsTrigger><TabsTrigger value="assign">Bus Assignments</TabsTrigger><TabsTrigger value="hostels">Hostels</TabsTrigger></TabsList>

      <TabsContent value="routes" className="space-y-4">
        <div className="flex justify-end"><Button variant="hero" className="gap-2"><Plus className="w-4 h-4" />New Route</Button></div>
        <div className="grid gap-4 md:grid-cols-2">
          {routes.map(r => (
            <Card key={r.name}><CardContent className="pt-6 space-y-3">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3"><div className="p-2 rounded-lg bg-primary/10"><Bus className="h-5 w-5 text-primary" /></div>
                  <div><p className="font-semibold">{r.name}</p><p className="text-xs text-muted-foreground">{r.stops} stops · {r.driver}</p></div>
                </div>
                <Badge variant={r.used >= r.capacity ? "destructive" : "outline"}>{r.used}/{r.capacity}</Badge>
              </div>
              <Progress value={(r.used / r.capacity) * 100} />
            </CardContent></Card>
          ))}
        </div>
      </TabsContent>

      <TabsContent value="assign">
        <Card><CardHeader><CardTitle>Route Assignments</CardTitle></CardHeader><CardContent><Table>
          <TableHeader><TableRow><TableHead>Route</TableHead><TableHead>Driver</TableHead><TableHead>Utilization</TableHead><TableHead className="text-right">Action</TableHead></TableRow></TableHeader>
          <TableBody>{routes.map(r => (<TableRow key={r.name}>
            <TableCell className="font-medium">{r.name}</TableCell><TableCell>{r.driver}</TableCell>
            <TableCell><div className="flex items-center gap-2"><Progress value={(r.used / r.capacity) * 100} className="w-32" /><span className="text-xs text-muted-foreground">{Math.round(r.used / r.capacity * 100)}%</span></div></TableCell>
            <TableCell className="text-right"><Button size="sm" variant="outline">Manage</Button></TableCell>
          </TableRow>))}</TableBody>
        </Table></CardContent></Card>
      </TabsContent>

      <TabsContent value="hostels">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {hostels.map(h => (
            <Card key={h.name}><CardContent className="pt-6 space-y-3">
              <div className="flex items-center gap-3"><div className="p-2 rounded-lg bg-primary/10"><Home className="h-5 w-5 text-primary" /></div>
                <div className="min-w-0"><p className="font-semibold truncate">{h.name}</p><p className="text-xs text-muted-foreground">Warden: {h.warden}</p></div>
              </div>
              <div><div className="flex justify-between text-xs mb-1"><span className="text-muted-foreground">Occupancy</span><span className="font-medium">{h.occupied}/{h.capacity}</span></div><Progress value={(h.occupied / h.capacity) * 100} /></div>
              <Button size="sm" variant="outline" className="w-full">View rooms</Button>
            </CardContent></Card>
          ))}
        </div>
      </TabsContent>
    </Tabs>
  </div>
);
export default Facilities;
