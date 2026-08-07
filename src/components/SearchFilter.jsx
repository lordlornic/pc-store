function SearchFilter({
  search,
  setSearch,
  category,
  setCategory
}) {


  return (

    <div className="search-filter">


      <input

        type="text"

        placeholder="ابحث عن قطعة..."

        value={search}

        onChange={(e)=>setSearch(e.target.value)}

      />


      <select

        value={category}

        onChange={(e)=>setCategory(e.target.value)}

      >

        <option value="">
          كل الأقسام
        </option>

        <option value="كرت شاشة">
          كروت شاشة
        </option>

        <option value="معالج">
          معالجات
        </option>

        <option value="رام">
          رامات
        </option>

        <option value="تخزين">
          تخزين
        </option>

        <option value="لوحة أم">
          لوحات أم
        </option>


      </select>


    </div>

  );

}


export default SearchFilter;