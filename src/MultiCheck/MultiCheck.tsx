import './MultiCheck.css';

import React, { useState, useEffect } from 'react';

export type Option = {
  label: string,
  value: string
}

/**
 * Notice:
 * 1. There should be a special `Select All` option with checkbox to control all passing options
 * 2. If columns > 1, the options should be placed from top to bottom in each column
 *
 * @param {string} label - the label text of this component
 * @param {Option[]} options - options
 * @param {string[]} values - default checked option values
 * @param {number} columns - default value is 1
 * @param {Function} onChange - when checked options are changed,
 *                             they should be passed to outside
 */
type Props = {
  label?: string,
  options: Option[],
  columns?: number,
  values?: string[]
  onChange?: (options: Option[]) => void,
}

const MultiCheck: React.FunctionComponent<Props> = (props): JSX.Element => {
  const columns = props.columns || 1;

  // 内部 state，用于跟踪当前选中的 option 值
  const [selectedValues, setSelectedValues] = useState<string[]>(props.values || []);

  // 当父组件 values 改变时，更新内部 state
  useEffect(() => {
    setSelectedValues(props.values || []);
  }, [props.values]);

  // 切换单个 option 的选中状态
  function toggleOption(value: string) {
    let nextSelected: string[];
    if (selectedValues.includes(value)) {
      // 取消选中
      nextSelected = selectedValues.filter(v => v !== value);
    } else {
      // 选中
      nextSelected = [...selectedValues, value];
    }
    setSelectedValues(nextSelected);

    // 通知父组件
    if (props.onChange) {
      const selectedOptions = props.options.filter(opt => nextSelected.includes(opt.value));
      props.onChange(selectedOptions);
    }
  }

  // 构建多列数组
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

      <div className="MultiCheck-columns">
        {columnsArray.map((colOptions, i) => (
          <div key={i} className="MultiCheck-column">
            {colOptions.map(opt => (
              <label key={opt.value} className="MultiCheck-option">
                <input type="checkbox" />
                {opt.label}
              </label>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export default MultiCheck;