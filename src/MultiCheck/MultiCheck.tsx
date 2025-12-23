import './MultiCheck.css';
import React, { useState, useEffect } from 'react';

export type Option = {
  label: string;
  value: string;
};

type Props = {
  label?: string;
  options: Option[];
  columns?: number;
  values?: string[];
  onChange?: (options: Option[]) => void;
};

const MultiCheck: React.FunctionComponent<Props> = (props): JSX.Element => {
  const columns = props.columns || 1;
  const [selectedValues, setSelectedValues] = useState<string[]>(props.values || []);

  // 同步父组件传入的 values
  useEffect(() => {
    setSelectedValues(props.values || []);
  }, [props.values]);

  // 判断是否所有选项都被选中
  const isAllSelected =
    props.options.length > 0 &&
    props.options.every(opt => selectedValues.includes(opt.value));

  // 切换单个选项
  function toggleOption(value: string) {
    let nextSelected: string[];
    if (selectedValues.includes(value)) {
      nextSelected = selectedValues.filter(v => v !== value);
    } else {
      nextSelected = [...selectedValues, value];
    }
    setSelectedValues(nextSelected);

    // 通知父组件选中状态变化
    if (props.onChange) {
      const selectedOptions = props.options.filter(opt =>
        nextSelected.includes(opt.value)
      );
      props.onChange(selectedOptions);
    }
  }

  // 切换 Select All
  function toggleSelectAll() {
    let nextSelected: string[];
    if (isAllSelected) {
      nextSelected = [];
    } else {
      nextSelected = props.options.map(opt => opt.value);
    }
    setSelectedValues(nextSelected);

    // 通知父组件选中状态变化
    if (props.onChange) {
      const selectedOptions = props.options.filter(opt =>
        nextSelected.includes(opt.value)
      );
      props.onChange(selectedOptions);
    }
  }

  // 多列布局
  const columnsArray: Option[][] = [];
  for (let i = 0; i < columns; i++) {
    columnsArray.push([]);
  }
  props.options.forEach((opt, index) => {
    const colIndex = index % columns;
    columnsArray[colIndex].push(opt);
  });

  return (
    <div className="MultiCheck">
      {props.label && <div className="MultiCheck-label">{props.label}</div>}

      {/* Select All 复选框 */}
      <label className="MultiCheck-option">
        <input
          type="checkbox"
          checked={isAllSelected}
          onChange={toggleSelectAll}
        />
        Select All
      </label>

      {/* 多列选项 */}
      <div className="MultiCheck-columns">
        {columnsArray.map((colOptions, i) => (
          <div key={i} className="MultiCheck-column">
            {colOptions.map(opt => (
              <label key={opt.value} className="MultiCheck-option">
                <input
                  type="checkbox"
                  checked={selectedValues.includes(opt.value)}
                  onChange={() => toggleOption(opt.value)}
                />
                {opt.label}
              </label>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};

export default MultiCheck;
