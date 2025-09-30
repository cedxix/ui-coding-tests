# Exercise 3: Drag-and-Drop Form Builder

## 🎯 Goals

Build a powerful, intuitive form builder that allows users to create dynamic forms through drag-and-drop interactions. This exercise tests your ability to:

- Implement complex drag-and-drop interactions
- Build dynamic, configurable UI components
- Handle complex state management with nested data structures
- Create a robust validation system
- Design an intuitive user experience for form creation

## 📋 Requirements

### Core Features
1. **Drag-and-Drop Interface**: Drag components from a palette to build forms
2. **Form Components**: Text input, email, number, select, radio, checkbox, textarea, date picker
3. **Real-time Preview**: Live preview of the form being built
4. **Property Panel**: Edit component properties (label, placeholder, validation, etc.)
5. **Form Validation**: Dynamic validation rules with real-time feedback
6. **JSON Export/Import**: Save and load form configurations
7. **Form Submission**: Handle form data and display results

### 🚀 Bar Raiser Challenges

**Advanced Interactions**:
- **Nested Components**: Support for field groups, sections, and conditional logic
- **Custom Components**: Allow users to create and save custom field types
- **Multi-step Forms**: Support for wizard-style forms with steps
- **Conditional Fields**: Show/hide fields based on other field values
- **Dynamic Options**: Load select/radio options from external APIs
- **File Upload**: Drag-and-drop file upload components with preview

**Professional Features**:
- **Form Templates**: Pre-built form templates (contact, survey, registration)
- **Responsive Builder**: Design forms that work on all screen sizes
- **Theme System**: Multiple visual themes and custom styling
- **Collaboration**: Multi-user editing with conflict resolution
- **Version History**: Track and restore previous form versions
- **Integration**: Export to popular form services (TypeForm, Google Forms style)

**Advanced Validation**:
- **Cross-field Validation**: Validate fields based on other field values
- **Custom Validation Rules**: User-defined validation functions
- **Async Validation**: Server-side validation integration
- **Validation Groups**: Different validation sets for different scenarios

## 💡 Tips

### Getting Started
1. Start with basic drag-and-drop using @dnd-kit
2. Create a simple component palette with 3-4 basic field types
3. Implement the property panel for editing field properties
4. Add form preview and validation last

### Architecture Suggestions
```
src/
├── components/
│   ├── FormBuilder/
│   │   ├── FormBuilder.tsx          # Main builder interface
│   │   ├── ComponentPalette.tsx     # Draggable components
│   │   ├── FormCanvas.tsx           # Drop zone for building
│   │   ├── PropertyPanel.tsx        # Edit component properties
│   │   └── FormPreview.tsx          # Live form preview
│   ├── FormFields/
│   │   ├── BaseField.tsx            # Common field wrapper
│   │   ├── TextField.tsx            # Text input component
│   │   ├── SelectField.tsx          # Select dropdown
│   │   ├── CheckboxField.tsx        # Checkbox component
│   │   └── RadioField.tsx           # Radio button group
│   └── Common/
│       ├── DragOverlay.tsx          # Custom drag preview
│       └── ValidationMessage.tsx    # Error display
├── hooks/
│   ├── useFormBuilder.tsx           # Form building logic
│   ├── useDragAndDrop.tsx          # DnD interactions
│   ├── useValidation.tsx           # Validation logic
│   └── useFormPreview.tsx          # Preview functionality
├── types/
│   ├── formBuilder.ts              # Form structure types
│   └── validation.ts               # Validation types
└── utils/
    ├── formSerializer.ts           # JSON export/import
    ├── validationRules.ts          # Validation functions
    └── templateLibrary.ts          # Form templates
```

### Drag-and-Drop Strategy
```typescript
// Example field configuration
interface FormField {
  id: string;
  type: 'text' | 'email' | 'select' | 'checkbox' | 'radio';
  label: string;
  placeholder?: string;
  required: boolean;
  validation: ValidationRule[];
  options?: string[]; // For select/radio
  properties: Record<string, any>;
}

// Example validation rule
interface ValidationRule {
  type: 'required' | 'email' | 'minLength' | 'maxLength' | 'pattern';
  value?: any;
  message: string;
}
```

### Performance Considerations
- Use React.memo for expensive field components
- Implement virtual scrolling for large forms
- Debounce property updates
- Optimize re-renders with careful state structure

## 📋 Field Types to Implement

### Basic Fields
- **Text Input**: Single-line text with validation
- **Email**: Email-specific validation and input type
- **Number**: Numeric input with min/max validation
- **Password**: Masked input with strength indicators
- **Textarea**: Multi-line text with character counting
- **Phone**: Phone number with formatting

### Selection Fields
- **Select Dropdown**: Single/multi-select options
- **Radio Buttons**: Single selection from options
- **Checkboxes**: Multiple selection options
- **Toggle Switch**: On/off boolean input

### Advanced Fields
- **Date Picker**: Date selection with calendar
- **Time Picker**: Time selection interface
- **Color Picker**: Color selection tool
- **File Upload**: Drag-and-drop file upload
- **Rich Text**: WYSIWYG text editor
- **Signature**: Digital signature capture

### Layout Components
- **Section**: Group related fields
- **Column Layout**: Multi-column field arrangement
- **Divider**: Visual separation elements
- **HTML Block**: Custom HTML content

## 🎨 Design Requirements

### Builder Interface
- **Left Panel**: Component palette with categorized fields
- **Center Canvas**: Main form building area with drop zones
- **Right Panel**: Property editor for selected components
- **Top Toolbar**: Save, load, preview, export actions

### User Experience
- Clear visual feedback during drag operations
- Hover states and drop indicators
- Undo/redo functionality
- Keyboard shortcuts for power users
- Responsive design for different screen sizes

### Visual Design
- Clean, modern interface
- Consistent spacing and typography
- Color-coded component types
- Smooth animations and transitions
- Professional appearance

## 🏆 Success Criteria

**Minimum Viable Product**:
- [ ] Drag 5+ field types from palette to canvas
- [ ] Edit field properties (label, placeholder, required)
- [ ] Form preview with working validation
- [ ] JSON export/import functionality
- [ ] Responsive form layout

**Bar Raiser Level**:
- [ ] 15+ field types including advanced components
- [ ] Conditional logic and dependent fields
- [ ] Multi-step form support
- [ ] Custom validation rules
- [ ] Form templates and themes
- [ ] Real-time collaboration features
- [ ] Performance optimized for 100+ fields
- [ ] Mobile-friendly builder interface
- [ ] Accessibility compliance
- [ ] Integration with external services

## 🔧 Bonus Features

- **AI Form Generation**: Generate forms from natural language descriptions
- **Analytics Dashboard**: Track form completion rates and field interactions
- **A/B Testing**: Test different form versions
- **Advanced Styling**: Custom CSS editor for form appearance
- **API Integration**: Connect forms to databases and webhooks
- **Workflow Integration**: Connect to Zapier, Slack, etc.
- **White Label**: Customizable branding and domain

## 🚀 Getting Started

```bash
npm install
npm run dev
```

Start by examining the component structure in `src/components/FormBuilder/` and implement basic drag-and-drop between the palette and canvas. Focus on creating a solid foundation before adding advanced features.

**Remember**: Great form builders prioritize user experience. Make it intuitive, fast, and powerful!