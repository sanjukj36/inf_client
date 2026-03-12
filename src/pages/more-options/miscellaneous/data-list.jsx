import { useEffect, useRef, useState } from "react";
import { toast } from "react-hot-toast";
import { VariableSizeGrid as Grid } from "react-window";
import { Check, Copy } from "lucide-react";
import PropTypes from "prop-types";
import { BoxCard } from "@/components/common/BoxCard";
import { ReadOnlyInput } from "@/components/common/ReadOnlyInput";
import { Switch } from "@/components/ui/switch";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger
} from "@/components/ui/tooltip";
import { RESPONSE_DATA_TYPE } from "@/lib/constants";
import { useStore } from "@/store/miscellaneous";

DataList.propTypes = {
  loading: PropTypes.bool
};
export function DataList({ loading }) {
  const containerRef = useRef(null);
  const [containerWidth, setContainerWidth] = useState(0);
  const [tableHeight, setTableHeight] = useState(() => {
    const allPadings = 32 + 32 + 50 + 55; // paddings
    const height = window.innerHeight;
    return height - allPadings || 600;
  });
  const { filteredData: data } = useStore(store => store);

  useEffect(() => {
    const changeHeight = () => {
      const allPadings = 32 + 32 + 50 + 55; // paddings
      const height = window.innerHeight;
      const tableHeight = height - allPadings;
      setTableHeight(tableHeight);
    };

    window.addEventListener("resize", changeHeight);

    if (containerRef.current) {
      setContainerWidth(containerRef.current.offsetWidth);
    }

    const observer = new ResizeObserver(entries => {
      if (entries[0]) {
        setContainerWidth(entries[0].contentRect.width);
      }
    });

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => {
      window.removeEventListener("resize", changeHeight);
      observer.disconnect();
    };
  }, []);

  const columnWidth = 350;
  const rowHeight = 50;
  const numColumns = Math.max(1, Math.floor(containerWidth / columnWidth));

  const renderCell = ({ columnIndex, rowIndex, style }) => {
    const index = rowIndex * numColumns + columnIndex;
    if (index >= data.length) return null;

    return (
      <div style={style} className="pr-1 pb-1">
        <DataCard data={data[index]} />
      </div>
    );
  };

  return (
    <div ref={containerRef} className="w-full mt-2 pt-2">
      {data?.length > 0 && containerWidth > 0 ? (
        <Grid
          columnCount={numColumns}
          columnWidth={() => containerWidth / numColumns}
          height={tableHeight}
          rowCount={Math.ceil(data.length / numColumns)}
          rowHeight={() => rowHeight}
          width={containerWidth}
        >
          {renderCell}
        </Grid>
      ) : (
        <BoxCard
          variant="none"
          loading={loading}
          className="col-start-1 col-end-[-1]"
        >
          <p>No Data found</p>
        </BoxCard>
      )}
    </div>
  );
}

DataCard.propTypes = {
  data: PropTypes.shape({
    title: PropTypes.string,
    value: PropTypes.oneOfType([
      PropTypes.bool,
      PropTypes.number,
      PropTypes.string
    ]),
    unit: PropTypes.string,
    data_type: PropTypes.oneOf([
      RESPONSE_DATA_TYPE.bool,
      RESPONSE_DATA_TYPE.char
    ]),
    register_no: PropTypes.oneOfType([PropTypes.number, PropTypes.string])
  })
};
function DataCard({ data }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async e => {
    e.stopPropagation();
    const textToCopy = data?.title || "";

    // Method 1: Modern Clipboard API (Requires Secure Context - HTTPS/Localhost)
    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(textToCopy);
        setCopied(true);
        toast.success("Title copied to clipboard");
        setTimeout(() => setCopied(false), 2000);
        return;
      } catch (err) {
        console.error("Clipboard API failed, trying fallback", err);
      }
    }

    // Method 2: Fallback using execCommand (Works on HTTP/IP)
    try {
      const textArea = document.createElement("textarea");
      textArea.value = textToCopy;
      // Ensure the textarea is off-screen
      textArea.style.position = "fixed";
      textArea.style.left = "-9999px";
      textArea.style.top = "0";
      document.body.appendChild(textArea);
      textArea.focus();
      textArea.select();
      const successful = document.execCommand("copy");
      document.body.removeChild(textArea);

      if (successful) {
        setCopied(true);
        toast.success("Tag copied to clipboard");
        setTimeout(() => setCopied(false), 2000);
      } else {
        throw new Error("Unable to copy");
      }
    } catch (err) {
      console.error("Copy failed", err);
      toast.error("Failed to copy");
    }
  };

  return (
    <BoxCard className="p-4 w-full h-full bg-white shadow-sm hover:shadow-md transition group">
      <div className="flex items-center justify-between gap-2 overflow-hidden">
        {/* Left Side: Title + Copy Button */}
        <div className="flex items-center gap-1.5 min-w-0 flex-1">
          <Tooltip>
            <TooltipTrigger asChild>
              <p className="text-gray-700 font-medium truncate cursor-default">
                {data?.title}
              </p>
            </TooltipTrigger>
            <TooltipContent side="bottom" collisionPadding={10}>
              <p>{data?.title}</p>
            </TooltipContent>
          </Tooltip>
          <button
            onClick={handleCopy}
            className="p-1 rounded-md hover:bg-gray-100 text-gray-400 hover:text-primary transition-all opacity-0 group-hover:opacity-100 flex-shrink-0"
            title="Copy title"
          >
            {copied ? (
              <Check size={14} className="text-green-600" />
            ) : (
              <Copy
                size={14}
                className="t
              ext-muted-foreground"
              />
            )}
          </button>
        </div>

        {/* Right Side: Value */}
        <div className="min-w-[5em] max-w-min px-2 focus:outline-none font-semibold rounded-xl text-center text-nowrap bg-gradient-to-b from-secondary to-input text-accent-foreground flex-shrink-0">
          <span className="text-gray-900 font-semibold">{data?.value}</span>
        </div>
      </div>
    </BoxCard>
  );
  return (
    <BoxCard className="p-2 flex items-center text-sm w-full h-full">
      <div className="flex justify-between">
        <p>{data?.title}</p>
        <ReadOnlyInput value={data.value} />
      </div>
    </BoxCard>
  );
  return (
    <BoxCard className="p-2 flex items-center text-sm w-full h-full">
      <div className="mr-2 text-muted-foreground font-semibold">
        <p>{data?.register_no}</p>
      </div>
      <p>{data?.title}</p>
      {data?.data_type === RESPONSE_DATA_TYPE.bool ? (
        <Switch className="ml-auto" checked={data.value} />
      ) : (
        <>
          <ReadOnlyInput value={data.value} />
          <p className="min-w-[3em] text-end">{data.unit}</p>
        </>
      )}
    </BoxCard>
  );
}
