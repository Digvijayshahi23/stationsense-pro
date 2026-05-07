'use client';

import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PackageOpen, Search, Upload, CheckCircle2, Phone, Tag, Image as ImageIcon, Loader2 } from 'lucide-react';

type Tab = 'lost' | 'found' | 'track';

export function LostFound() {
  const [activeTab, setActiveTab] = useState<Tab>('lost');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analyzedTags, setAnalyzedTags] = useState<string[]>([]);
  const [imageUploaded, setImageUploaded] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const tabs = [
    { id: 'lost' as Tab, label: 'Report Lost', icon: PackageOpen },
    { id: 'found' as Tab, label: 'Report Found', icon: CheckCircle2 },
    { id: 'track' as Tab, label: 'Track Status', icon: Search },
  ];

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setImageUploaded(true);
      setIsAnalyzing(true);
      // Simulate AI Vision Analysis
      setTimeout(() => {
        setIsAnalyzing(false);
        setAnalyzedTags(['Black Backpack', 'Electronics', 'HP Logo']);
      }, 2000);
    }
  };

  return (
    <div className="card-premium rounded-3xl overflow-hidden">
      <div className="bg-gradient-to-r from-stone-800 to-stone-900 p-4">
        <h3 className="text-white font-bold flex items-center gap-2">
          <PackageOpen className="h-5 w-5" /> Lost & Found
        </h3>
      </div>
      <div className="flex border-b border-stone-200 dark:border-stone-800">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => {
              setActiveTab(tab.id);
              setImageUploaded(false);
              setAnalyzedTags([]);
            }}
            className={`flex-1 py-3 text-xs font-bold flex items-center justify-center gap-1.5 transition-colors ${
              activeTab === tab.id ? 'text-green-600 border-b-2 border-green-600 bg-green-50/50 dark:bg-green-900/10' : 'text-stone-500 hover:text-stone-700 hover:bg-stone-50 dark:hover:bg-stone-800'
            }`}
          >
            <tab.icon className="h-3.5 w-3.5" /> {tab.label}
          </button>
        ))}
      </div>
      <div className="p-4">
        {activeTab === 'lost' && (
          <div className="space-y-3">
            <p className="text-xs text-stone-500 mb-3">Report a lost item. Our AI will try to match it with found items.</p>
            
            {/* Image Upload Zone */}
            <div 
              onClick={() => fileInputRef.current?.click()}
              className="border-2 border-dashed border-stone-300 dark:border-stone-700 rounded-2xl p-6 text-center cursor-pointer hover:bg-stone-50 dark:hover:bg-stone-900/50 transition-colors"
            >
              <input type="file" ref={fileInputRef} className="hidden" accept="image/*" onChange={handleImageUpload} />
              {isAnalyzing ? (
                <div className="flex flex-col items-center gap-2">
                  <Loader2 className="h-6 w-6 text-green-500 animate-spin" />
                  <p className="text-xs text-stone-500">SENSE AI analyzing image...</p>
                </div>
              ) : imageUploaded ? (
                <div className="flex flex-col items-center gap-2">
                  <CheckCircle2 className="h-6 w-6 text-green-500" />
                  <p className="text-xs font-bold text-stone-700 dark:text-stone-300">Image Uploaded Successfully</p>
                </div>
              ) : (
                <div className="flex flex-col items-center gap-2">
                  <Upload className="h-6 w-6 text-stone-400" />
                  <p className="text-xs text-stone-500">Click to upload a reference photo</p>
                </div>
              )}
            </div>

            {/* AI Tags */}
            <AnimatePresence>
              {analyzedTags.length > 0 && (
                <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} className="flex flex-wrap gap-2">
                  {analyzedTags.map(tag => (
                    <span key={tag} className="text-[10px] bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300 px-2 py-1 rounded-md flex items-center gap-1 font-medium">
                      <Tag className="h-3 w-3" /> {tag}
                    </span>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>

            <div className="space-y-2">
              <select className="w-full bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 rounded-xl px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-green-500/50">
                <option>Select item category</option>
                <option>Bag / Luggage</option>
                <option>Electronics (Phone, Laptop)</option>
                <option>Documents / ID</option>
                <option>Other</option>
              </select>
              <input type="text" placeholder="Train number / Platform" className="w-full bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 rounded-xl px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-green-500/50" />
              <textarea placeholder="Additional details..." rows={2} className="w-full bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 rounded-xl px-3 py-2.5 text-sm resize-none outline-none focus:ring-2 focus:ring-green-500/50" />
            </div>
            <button className="w-full bg-gradient-to-r from-green-600 to-emerald-600 text-white py-3 rounded-xl font-bold text-sm hover:opacity-90 transition-opacity shadow-lg shadow-green-500/20">
              Submit Lost Report
            </button>
          </div>
        )}
        {activeTab === 'found' && (
          <div className="space-y-3">
            <p className="text-xs text-stone-500 mb-3">Upload a photo of the item you found. SENSE AI will auto-tag it.</p>
            {/* Image Upload Zone */}
            <div 
              onClick={() => fileInputRef.current?.click()}
              className="border-2 border-dashed border-stone-300 dark:border-stone-700 rounded-2xl p-6 text-center cursor-pointer hover:bg-stone-50 dark:hover:bg-stone-900/50 transition-colors"
            >
              <input type="file" ref={fileInputRef} className="hidden" accept="image/*" onChange={handleImageUpload} />
              {isAnalyzing ? (
                <div className="flex flex-col items-center gap-2">
                  <Loader2 className="h-6 w-6 text-blue-500 animate-spin" />
                  <p className="text-xs text-stone-500">SENSE AI extracting tags...</p>
                </div>
              ) : imageUploaded ? (
                <div className="flex flex-col items-center gap-2">
                  <CheckCircle2 className="h-6 w-6 text-blue-500" />
                  <p className="text-xs font-bold text-stone-700 dark:text-stone-300">Item Logged Successfully</p>
                </div>
              ) : (
                <div className="flex flex-col items-center gap-2">
                  <ImageIcon className="h-6 w-6 text-stone-400" />
                  <p className="text-xs text-stone-500">Upload item photo</p>
                </div>
              )}
            </div>

            <AnimatePresence>
              {analyzedTags.length > 0 && (
                <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} className="flex flex-wrap gap-2">
                  {analyzedTags.map(tag => (
                    <span key={tag} className="text-[10px] bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 px-2 py-1 rounded-md flex items-center gap-1 font-medium">
                      <Tag className="h-3 w-3" /> {tag}
                    </span>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
            <input type="text" placeholder="Where did you find it?" className="w-full bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 rounded-xl px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-500/50" />
            <button className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-3 rounded-xl font-bold text-sm hover:opacity-90 transition-opacity shadow-lg shadow-blue-500/20">
              Submit Found Report
            </button>
          </div>
        )}
        {activeTab === 'track' && (
          <div className="space-y-3">
            <p className="text-xs text-stone-500 mb-3">Track the status of your lost item report.</p>
            <div className="flex gap-2">
              <input type="text" placeholder="Reference number (e.g. LNF-1029)" className="flex-1 bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 rounded-xl px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-green-500/50" />
              <button className="bg-stone-900 dark:bg-white text-white dark:text-stone-900 px-4 rounded-xl font-bold text-sm hover:opacity-90 transition-opacity">
                Track
              </button>
            </div>
            <div className="bg-stone-50 dark:bg-stone-800 rounded-xl p-4 text-center border border-stone-100 dark:border-stone-700">
              <Search className="h-8 w-8 text-stone-300 mx-auto mb-2" />
              <p className="text-xs font-medium text-stone-500">Waiting for reference number</p>
            </div>
          </div>
        )}
        <div className="mt-4 pt-3 border-t border-stone-200 dark:border-stone-800">
          <a href="tel:139" className="flex items-center gap-2 text-xs font-medium text-stone-500 hover:text-green-600 transition-colors">
            <Phone className="h-3.5 w-3.5" /> Need help? Call 139 (Press 4)
          </a>
        </div>
      </div>
    </div>
  );
}
