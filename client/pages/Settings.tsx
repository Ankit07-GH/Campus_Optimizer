/*
import { useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { User, Bell, Lock, Download, LogOut } from "lucide-react";

export default function Settings() {
  const { user, logout } = useAuth();
  const [saved, setSaved] = useState(false);
  const [formData, setFormData] = useState({
    name: user?.name || "",
    email: user?.email || "",
    department: user?.department || "",
  });
  const [notifications, setNotifications] = useState({
    bookingConfirmation: true,
    cancellationAlert: true,
    weeklyReport: false,
    systemUpdates: true,
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleNotificationChange = (key: string) => {
    setNotifications((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const handleLogout = () => {
    logout();
    window.location.href = "/";
  };
*/

  // return (
  //   <div className="space-y-6">
  //     {/* Header */}
  //     <div>
  //       <h1 className="text-3xl md:text-4xl font-bold text-slate-900">
  //         Settings
  //       </h1>
  //       <p className="text-slate-600 mt-2">
  //         Manage your profile and preferences
  //       </p>
  //     </div>

  //     {/* Success Message */}
  //     {saved && (
  //       <div className="p-4 rounded-lg bg-green-50 border border-green-200 flex gap-3 animate-slide-in-down">
  //         <div className="text-green-600">✓</div>
  //         <p className="text-sm text-green-600 font-medium">
  //           Settings saved successfully!
  //         </p>
  //       </div>
  //     )}

//       {/* Settings Tabs */}
//       <Tabs defaultValue="profile" className="w-full">
//         <TabsList className="grid w-full grid-cols-3">
//           <TabsTrigger value="profile">Profile</TabsTrigger>
//           <TabsTrigger value="notifications">Notifications</TabsTrigger>
//           <TabsTrigger value="account">Account</TabsTrigger>
//         </TabsList>

//         {/* Profile Tab */}
//         <TabsContent value="profile" className="space-y-4">
//           <Card className="p-6 shadow-soft">
//             <div className="space-y-6">
//               {/* Profile Header */}
//               <div className="flex items-center gap-4">
//                 <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white text-2xl font-bold">
//                   {user?.name.charAt(0).toUpperCase()}
//                 </div>
//                 <div>
//                   <h2 className="text-xl font-bold text-slate-900">
//                     {user?.name}
//                   </h2>
//                   <p className="text-slate-600 capitalize text-sm">
//                     {user?.role}
//                   </p>
//                 </div>
//               </div>

//               {/* Form Fields */}
//               <div className="space-y-4">
//                 <div className="space-y-2">
//                   <Label htmlFor="name">Full Name</Label>
//                   <Input
//                     id="name"
//                     name="name"
//                     value={formData.name}
//                     onChange={handleInputChange}
//                     className="bg-slate-50 border-slate-200"
//                   />
//                 </div>

//                 <div className="space-y-2">
//                   <Label htmlFor="email">Email Address</Label>
//                   <Input
//                     id="email"
//                     name="email"
//                     type="email"
//                     value={formData.email}
//                     onChange={handleInputChange}
//                     className="bg-slate-50 border-slate-200"
//                   />
//                 </div>

//                 {user?.role === "faculty" && (
//                   <div className="space-y-2">
//                     <Label htmlFor="department">Department</Label>
//                     <Input
//                       id="department"
//                       name="department"
//                       value={formData.department}
//                       onChange={handleInputChange}
//                       className="bg-slate-50 border-slate-200"
//                       placeholder="e.g., Computer Science"
//                     />
//                   </div>
//                 )}

//                 <div className="pt-4">
//                   <Button
//                     onClick={handleSave}
//                     className="bg-primary hover:bg-primary/90"
//                   >
//                     Save Changes
//                   </Button>
//                 </div>
//               </div>
//             </div>
//           </Card>
//         </TabsContent>

//         {/* Notifications Tab */}
//         <TabsContent value="notifications" className="space-y-4">
//           <Card className="p-6 shadow-soft">
//             <div className="space-y-6">
//               <div className="flex items-start justify-between">
//                 <div>
//                   <h3 className="font-semibold text-slate-900 flex items-center gap-2">
//                     <Bell className="w-5 h-5" />
//                     Booking Confirmations
//                   </h3>
//                   <p className="text-sm text-slate-600 mt-1">
//                     Receive emails when bookings are confirmed
//                   </p>
//                 </div>
//                 <Switch
//                   checked={notifications.bookingConfirmation}
//                   onCheckedChange={() =>
//                     handleNotificationChange("bookingConfirmation")
//                   }
//                 />
//               </div>

//               <div className="border-t border-slate-200"></div>

//               <div className="flex items-start justify-between">
//                 <div>
//                   <h3 className="font-semibold text-slate-900 flex items-center gap-2">
//                     <Bell className="w-5 h-5" />
//                     Cancellation Alerts
//                   </h3>
//                   <p className="text-sm text-slate-600 mt-1">
//                     Get notified when bookings are cancelled
//                   </p>
//                 </div>
//                 <Switch
//                   checked={notifications.cancellationAlert}
//                   onCheckedChange={() =>
//                     handleNotificationChange("cancellationAlert")
//                   }
//                 />
//               </div>

//               <div className="border-t border-slate-200"></div>

//               <div className="flex items-start justify-between">
//                 <div>
//                   <h3 className="font-semibold text-slate-900 flex items-center gap-2">
//                     <Bell className="w-5 h-5" />
//                     Weekly Reports
//                   </h3>
//                   <p className="text-sm text-slate-600 mt-1">
//                     Receive weekly usage and analytics reports
//                   </p>
//                 </div>
//                 <Switch
//                   checked={notifications.weeklyReport}
//                   onCheckedChange={() =>
//                     handleNotificationChange("weeklyReport")
//                   }
//                 />
//               </div>

//               <div className="border-t border-slate-200"></div>

//               <div className="flex items-start justify-between">
//                 <div>
//                   <h3 className="font-semibold text-slate-900 flex items-center gap-2">
//                     <Bell className="w-5 h-5" />
//                     System Updates
//                   </h3>
//                   <p className="text-sm text-slate-600 mt-1">
//                     Be notified about system maintenance and updates
//                   </p>
//                 </div>
//                 <Switch
//                   checked={notifications.systemUpdates}
//                   onCheckedChange={() =>
//                     handleNotificationChange("systemUpdates")
//                   }
//                 />
//               </div>

//               <div className="pt-4">
//                 <Button
//                   onClick={handleSave}
//                   className="bg-primary hover:bg-primary/90"
//                 >
//                   Save Preferences
//                 </Button>
//               </div>
//             </div>
//           </Card>
//         </TabsContent>

//         {/* Account Tab */}
//         <TabsContent value="account" className="space-y-4">
//           <Card className="p-6 shadow-soft">
//             <div className="space-y-6">
//               {/* Password Section */}
//               <div>
//                 <h3 className="font-semibold text-slate-900 flex items-center gap-2 mb-4">
//                   <Lock className="w-5 h-5" />
//                   Security
//                 </h3>
//                 <Button variant="outline" className="border-slate-200">
//                   Change Password
//                 </Button>
//               </div>

//               <div className="border-t border-slate-200"></div>

//               {/* Data Export */}
//               <div>
//                 <h3 className="font-semibold text-slate-900 flex items-center gap-2 mb-4">
//                   <Download className="w-5 h-5" />
//                   Data & Privacy
//                 </h3>
//                 <p className="text-sm text-slate-600 mb-4">
//                   Download your data or delete your account
//                 </p>
//                 <div className="flex gap-3">
//                   <Button variant="outline" className="border-slate-200">
//                     Download My Data
//                   </Button>
//                 </div>
//               </div>

//               <div className="border-t border-slate-200"></div>

//               {/* Logout */}
//               <div>
//                 <h3 className="font-semibold text-slate-900 flex items-center gap-2 mb-4">
//                   <LogOut className="w-5 h-5" />
//                   Session
//                 </h3>
//                 <Button
//                   onClick={handleLogout}
//                   variant="outline"
//                   className="border-red-200 text-red-600 hover:bg-red-50"
//                 >
//                   Logout
//                 </Button>
//               </div>
//             </div>
//           </Card>
//         </TabsContent>
//       </Tabs>
//     </div>
//   );
// }
