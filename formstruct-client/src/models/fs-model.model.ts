export class FSForm {
    id?: number;
    title: string = '';
    pages: FSPage[] = [];

    constructor(obj?: Partial<FSForm>) {
        this.patch(obj);
    }

    copy() {
        return new FSForm({
            id: this.id,
            title: this.title,
            pages: this.pages.map(p => p.copy())
        });
    }

    patch(fsForm?: Partial<FSForm>) {
        if (fsForm) {
            this.id = fsForm.id ?? this.id;
            this.title = fsForm.title ?? this.title;
            if (fsForm.pages) {
                this.pages = fsForm.pages.map(p => new FSPage(p));
            }
        }
    }
}

export class FSPage {
    id?: number;
    title: string = '';
    fields: FSField[] = [];

    constructor(obj?: Partial<FSPage>) {
        this.patch(obj);
    }

    copy() {
        return new FSPage({
            id: this.id,
            title: this.title,
            fields: this.fields.map(f => f.copy())
        });
    }

    patch(fsPage?: Partial<FSPage>) {
        if (fsPage) {
            this.id = fsPage.id ?? this.id;
            this.title = fsPage.title ?? this.title;
            if (fsPage.fields) {
                this.fields = fsPage.fields.map(f => new FSField(f));
            }
        }
    }
}

export class FSField {
    id?: number;
    label: string = '';
    fieldtype: FSFieldType = FSFieldType.none;

    constructor(obj?: Partial<FSField>) {
        this.patch(obj);
    }

    copy() {
        return new FSField({
            id: this.id,
            label: this.label,
            fieldtype: this.fieldtype
        });
    }

    patch(fsField?: Partial<FSField>) {
        if (fsField) {
            this.id = fsField.id ?? this.id;
            this.label = fsField.label ?? this.label;
            this.fieldtype = fsField.fieldtype ?? this.fieldtype;
        }
    }
}

export enum FSFieldType {
    none,
    text,
    number,
    date,
    time,
    datetime,
    check,
    radio,
    select
}