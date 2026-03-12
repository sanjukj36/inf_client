import { useEffect, useState } from "react";
import { toast } from "react-hot-toast";
import { Copy, RefreshCcw } from "lucide-react";
import { PageWrapper } from "@/components/layout/page-wrapper";
import { Title } from "@/components/layout/title";
import { Button } from "@/components/ui/button";
import miscellaneousApi from "@/infrastructure/miscellaneous";
import { useStore } from "@/store/miscellaneous";
import { DataList } from "./data-list";
import { SearchComponent } from "./search-component";

function Miscellaneous() {
  const store = useStore(store => store);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchMiscellaneousData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const fetchMiscellaneousData = async () => {
    setLoading(true);
    // eslint-disable-next-line no-unused-vars
    const [data, err] = await miscellaneousApi.getMiscellaneousDataAPI();

    if (data) {
      store.setData(data);
      store.setFilteredData(data);
    }
    setLoading(false);
  };

  const handleCopyAll = async () => {
    const { filteredData } = store;
    if (!filteredData || filteredData.length === 0) {
      toast.error("No data to copy");
      return;
    }

    const textToCopy = JSON.stringify(filteredData, null, 2);

    // Method 1: Modern Clipboard API
    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(textToCopy);
        toast.success("All data copied to clipboard");
        return;
      } catch (err) {
        console.error("Clipboard API failed", err);
      }
    }

    // Method 2: Fallback
    try {
      const textArea = document.createElement("textarea");
      textArea.value = textToCopy;
      textArea.style.position = "fixed";
      textArea.style.left = "-9999px";
      document.body.appendChild(textArea);
      textArea.focus();
      textArea.select();
      const successful = document.execCommand("copy");
      document.body.removeChild(textArea);

      if (successful) {
        toast.success("All data copied to clipboard");
      } else {
        throw new Error("Unable to copy");
      }
    } catch (err) {
      toast.error("Failed to copy all data");
    }
  };

  return (
    <PageWrapper>
      <Title title="Miscellaneous" className="uppercase" />
      <div className="flex gap-2 items-center justify-between">
        <div className="flex gap-2 items-center">
          <Button onClick={fetchMiscellaneousData} size="icon" title="Refresh">
            <RefreshCcw className={loading && "animate-spin"} />
          </Button>
          <SearchComponent />
        </div>
        <Button
          onClick={handleCopyAll}
          size="icon"
          variant="outline"
          title="Copy All Displayed Data"
        >
          <Copy size={18} />
        </Button>
      </div>
      <DataList loading={loading} />
    </PageWrapper>
  );
}

Miscellaneous.propTypes = {};

export default Miscellaneous;
