import React, { useState } from "react";

import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "../ui/dialog";
import { Mail, Plus, Trash2, Users, Lock, Loader2 } from "lucide-react";
import { useParams } from "next/navigation";
import { addAccount } from "@/actions/accounts";
export type Account = {
  email: string;
  accountType: "MANAGER" | "WORKER";
  verified: boolean;
};
interface AccountCardProps {
  accounts: Account[];
  setError: (value: React.SetStateAction<string>) => void;
  setSubmitting: (value: React.SetStateAction<boolean>) => void;
  submitting: boolean;
  loadRestaurantData: () => void;
  role: "MANAGER" | "WORKER" | "ADMIN";
}
const AccountCard: React.FC<AccountCardProps> = ({
  accounts,
  submitting,
  setError,
  setSubmitting,
  loadRestaurantData,
  role,
}) => {
  const params = useParams();
  const restaurantId = params.id as string;

  const [showAccountDialog, setShowAccountDialog] = useState(false);
  const handleRemoveAccount = async (email: string) => {
    if (!confirm(`Are you sure you want to remove ${email}?`)) {
      return;
    }

    try {
      setError("");
      console.log("Remove Account:", { email, restaurantId });
      // await removeAccount(restaurantId, email);

      alert("Account removed successfully!");
      loadRestaurantData();
    } catch (err: any) {
      setError(err.message || "Failed to remove account");
    }
  };
  const [accountForm, setAccountForm] = useState({
    email: "",
    password: "",
    accountType: "MANAGER" as "MANAGER" | "WORKER",
  });
  const handleAddAccount = async () => {
    if (!accountForm.email || !accountForm.password) {
      setError("Please fill in all required fields");
      return;
    }

    try {
      setSubmitting(true);
      setError("");
      await addAccount(
        restaurantId,
        accountForm.email,
        accountForm.accountType,
        accountForm.password
      );
      setShowAccountDialog(false);
      setAccountForm({
        email: "",
        password: "",
        accountType: "MANAGER",
      });
      loadRestaurantData();
    } catch (err: any) {
      setError(err.message || "Failed to add account");
    } finally {
      setSubmitting(false);
    }
  };
  return (
    <div>
      {" "}
      <Card className="border-yellow-200">
        <CardHeader>
          <div className="flex justify-between items-center">
            <CardTitle className="text-yellow-700 flex items-center gap-2">
              <Users className="w-5 h-5" />
              Staff Accounts ({accounts.length})
            </CardTitle>
            <Button
              onClick={() => setShowAccountDialog(true)}
              className="bg-yellow-500 hover:bg-yellow-600"
            >
              <Plus className="w-4 h-4 mr-2" />
              Add Account
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          {accounts.length === 0 ? (
            <p className="text-gray-500 text-center py-8">
              No staff accounts added yet
            </p>
          ) : (
            <div className="space-y-3">
              {accounts.map((account, idx) => (
                <div
                  key={idx}
                  className="border border-yellow-100 rounded-lg p-4 flex items-center justify-between hover:shadow-md transition-shadow"
                >
                  <div className="flex items-center gap-3">
                    <Mail className="w-5 h-5 text-yellow-500" />
                    <div>
                      <p className="font-medium text-gray-800">
                        {account.email}
                      </p>
                      <p className="text-sm text-gray-600">
                        {account.accountType}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    {account.verified ? (
                      <span className="px-3 py-1 bg-green-100 text-green-700 text-xs rounded-full font-medium">
                        Verified
                      </span>
                    ) : (
                      <span className="px-3 py-1 bg-gray-100 text-gray-700 text-xs rounded-full font-medium">
                        Pending
                      </span>
                    )}
                    <button
                      onClick={() => handleRemoveAccount(account.email)}
                      className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                      title="Remove account"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>{" "}
      <Dialog open={showAccountDialog} onOpenChange={setShowAccountDialog}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Add Staff Account</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1">Email *</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="email"
                  value={accountForm.email}
                  onChange={(e) =>
                    setAccountForm({ ...accountForm, email: e.target.value })
                  }
                  className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
                  placeholder="staff@example.com"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">
                Password *
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="password"
                  value={accountForm.password}
                  onChange={(e) =>
                    setAccountForm({
                      ...accountForm,
                      password: e.target.value,
                    })
                  }
                  className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
                  placeholder="••••••••"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">
                Account Type *
              </label>
              <select
                value={accountForm.accountType}
                onChange={(e) =>
                  setAccountForm({
                    ...accountForm,
                    accountType: e.target.value as "MANAGER" | "WORKER",
                  })
                }
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
              >
                <option value="MANAGER">Manager</option>
                <option value="WORKER">Worker</option>
              </select>
            </div>
            <div className="flex gap-3 pt-4">
              <Button
                onClick={() => setShowAccountDialog(false)}
                variant="outline"
                className="flex-1"
                disabled={submitting}
              >
                Cancel
              </Button>
              <Button
                onClick={handleAddAccount}
                className="flex-1 bg-yellow-500 hover:bg-yellow-600"
                disabled={submitting}
              >
                {submitting ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Adding...
                  </>
                ) : (
                  "Add Account"
                )}
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default AccountCard;
