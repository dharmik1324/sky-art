import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Select } from "../ui/select";
import { SelectItem } from "../ui/selectItems";
import { Textarea } from "../ui/textarea";

export const CommonForm = ({
  formControls,
  formData,
  setFormData,
  onSubmit,
  buttonText,
  isBtnDisabled,
}) => {
  function renderInputsByComponentsType(getControlItem) {
    const id = getControlItem.name;
    const value = formData[getControlItem.name] || "";

    switch (getControlItem.componentType) {
      case "input":
        return (
          <Input
            id={id}
            name={getControlItem.name}
            placeholder={getControlItem.placeholder}
            type={getControlItem.type}
            value={value}
            onChange={(event) =>
              setFormData({
                ...formData,
                [getControlItem.name]: event.target.value,
              })
            }
          />
        );

      case "select":
        return (
          <Select
            id={id}
            name={getControlItem.name}
            value={value}
            onChange={(e) =>
              setFormData({
                ...formData,
                [getControlItem.name]: e.target.value,
              })
            }
          >
            {getControlItem.options.map((optionItem) => (
              <SelectItem key={optionItem.id} value={optionItem.id}>
                {optionItem.label}
              </SelectItem>
            ))}
          </Select>
        );

      case "textarea":
        return (
          <Textarea
            id={id}
            name={getControlItem.name}
            placeholder={getControlItem.placeholder}
            value={value}
            onChange={(event) =>
              setFormData({
                ...formData,
                [getControlItem.name]: event.target.value,
              })
            }
          />
        );

      default:
        return (
          <Input
            id={id}
            name={getControlItem.name}
            placeholder={getControlItem.placeholder}
            type={getControlItem.type}
            value={value}
            onChange={(event) =>
              setFormData({
                ...formData,
                [getControlItem.name]: event.target.value,
              })
            }
          />
        );
    }
  }

  return (
    <form onSubmit={onSubmit} action="">
      <div className="flex flex-col gap-3">
        {formControls.map((controlItem) => (
          <div className="grid w-medium gap-1.5" key={controlItem.name}>
            <Label htmlFor={controlItem.name} className="md-1 font-medium">
              {controlItem.label}
            </Label>
            {renderInputsByComponentsType(controlItem)}
          </div>
        ))}
      </div>
      <Button
        disabled={isBtnDisabled}
        type="submit"
        className="w-full bg-black text-white p-2 rounded-lg mt-[20px]"
      >
        {buttonText || "Submit"}
      </Button>
    </form>
  );
};
