//region block: polyfills
if (typeof Math.imul === 'undefined') {
  Math.imul = function imul(a, b) {
    return (a & 4.29490176E9) * (b & 65535) + (a & 65535) * (b | 0) | 0;
  };
}
if (typeof ArrayBuffer.isView === 'undefined') {
  ArrayBuffer.isView = function (a) {
    return a != null && a.__proto__ != null && a.__proto__.__proto__ === Int8Array.prototype.__proto__;
  };
}
if (typeof Array.prototype.fill === 'undefined') {
  // Polyfill from https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/fill#Polyfill
  Object.defineProperty(Array.prototype, 'fill', {value: function (value) {
    // Steps 1-2.
    if (this == null) {
      throw new TypeError('this is null or not defined');
    }
    var O = Object(this); // Steps 3-5.
    var len = O.length >>> 0; // Steps 6-7.
    var start = arguments[1];
    var relativeStart = start >> 0; // Step 8.
    var k = relativeStart < 0 ? Math.max(len + relativeStart, 0) : Math.min(relativeStart, len); // Steps 9-10.
    var end = arguments[2];
    var relativeEnd = end === undefined ? len : end >> 0; // Step 11.
    var finalValue = relativeEnd < 0 ? Math.max(len + relativeEnd, 0) : Math.min(relativeEnd, len); // Step 12.
    while (k < finalValue) {
      O[k] = value;
      k++;
    }
    ; // Step 13.
    return O;
  }});
}
[Int8Array, Int16Array, Uint16Array, Int32Array, Float32Array, Float64Array].forEach(function (TypedArray) {
  if (typeof TypedArray.prototype.fill === 'undefined') {
    Object.defineProperty(TypedArray.prototype, 'fill', {value: Array.prototype.fill});
  }
});
if (typeof Math.clz32 === 'undefined') {
  Math.clz32 = function (log, LN2) {
    return function (x) {
      var asUint = x >>> 0;
      if (asUint === 0) {
        return 32;
      }
      return 31 - (log(asUint) / LN2 | 0) | 0; // the "| 0" acts like math.floor
    };
  }(Math.log, Math.LN2);
}
if (typeof String.prototype.startsWith === 'undefined') {
  Object.defineProperty(String.prototype, 'startsWith', {value: function (searchString, position) {
    position = position || 0;
    return this.lastIndexOf(searchString, position) === position;
  }});
}
if (typeof String.prototype.endsWith === 'undefined') {
  Object.defineProperty(String.prototype, 'endsWith', {value: function (searchString, position) {
    var subjectString = this.toString();
    if (position === undefined || position > subjectString.length) {
      position = subjectString.length;
    }
    position -= searchString.length;
    var lastIndex = subjectString.indexOf(searchString, position);
    return lastIndex !== -1 && lastIndex === position;
  }});
}
//endregion
//region block: imports
var imul_0 = Math.imul;
var isView = ArrayBuffer.isView;
var clz32 = Math.clz32;
//endregion
//region block: pre-declaration
initMetadataForInterface(CharSequence, 'CharSequence');
initMetadataForInterface(Comparable, 'Comparable');
initMetadataForClass(Number_0, 'Number');
initMetadataForObject(Unit, 'Unit');
initMetadataForClass(_no_name_provided__qut3iv);
initMetadataForCompanion(Companion);
initMetadataForClass(Char, 'Char', VOID, VOID, [Comparable]);
initMetadataForInterface(Collection, 'Collection');
initMetadataForInterface(KtList, 'List', VOID, VOID, [Collection]);
initMetadataForInterface(Entry, 'Entry');
initMetadataForInterface(KtMap, 'Map');
initMetadataForInterface(KtSet, 'Set', VOID, VOID, [Collection]);
initMetadataForInterface(MutableIterable, 'MutableIterable');
initMetadataForCompanion(Companion_0);
initMetadataForClass(Enum, 'Enum', VOID, VOID, [Comparable]);
initMetadataForCompanion(Companion_1);
initMetadataForClass(Long, 'Long', VOID, Number_0, [Number_0, Comparable]);
initMetadataForInterface(FunctionAdapter, 'FunctionAdapter');
initMetadataForClass(arrayIterator$1);
initMetadataForInterface(Comparator, 'Comparator');
initMetadataForClass(AbstractCollection, 'AbstractCollection', VOID, VOID, [Collection]);
initMetadataForClass(AbstractMutableCollection, 'AbstractMutableCollection', VOID, AbstractCollection, [AbstractCollection, Collection, MutableIterable]);
initMetadataForClass(IteratorImpl, 'IteratorImpl');
initMetadataForClass(AbstractMutableList, 'AbstractMutableList', VOID, AbstractMutableCollection, [AbstractMutableCollection, KtList, MutableIterable, Collection]);
initMetadataForClass(AbstractMap, 'AbstractMap', VOID, VOID, [KtMap]);
initMetadataForClass(AbstractMutableMap, 'AbstractMutableMap', VOID, AbstractMap, [AbstractMap, KtMap]);
initMetadataForClass(AbstractMutableSet, 'AbstractMutableSet', VOID, AbstractMutableCollection, [AbstractMutableCollection, MutableIterable, KtSet, Collection]);
initMetadataForCompanion(Companion_2);
initMetadataForInterface(RandomAccess, 'RandomAccess');
initMetadataForClass(ArrayList, 'ArrayList', ArrayList_init_$Create$, AbstractMutableList, [AbstractMutableList, KtList, MutableIterable, Collection, RandomAccess]);
initMetadataForClass(HashMap, 'HashMap', HashMap_init_$Create$, AbstractMutableMap, [AbstractMutableMap, KtMap]);
initMetadataForClass(HashMapKeys, 'HashMapKeys', VOID, AbstractMutableSet, [MutableIterable, KtSet, Collection, AbstractMutableSet]);
initMetadataForClass(HashMapEntrySetBase, 'HashMapEntrySetBase', VOID, AbstractMutableSet, [MutableIterable, KtSet, Collection, AbstractMutableSet]);
initMetadataForClass(HashMapEntrySet, 'HashMapEntrySet', VOID, HashMapEntrySetBase);
initMetadataForClass(HashMapKeysDefault$iterator$1);
initMetadataForClass(HashMapKeysDefault, 'HashMapKeysDefault', VOID, AbstractMutableSet);
initMetadataForClass(HashSet, 'HashSet', HashSet_init_$Create$, AbstractMutableSet, [AbstractMutableSet, MutableIterable, KtSet, Collection]);
initMetadataForCompanion(Companion_3);
initMetadataForClass(Itr, 'Itr');
initMetadataForClass(KeysItr, 'KeysItr', VOID, Itr);
initMetadataForClass(EntriesItr, 'EntriesItr', VOID, Itr);
initMetadataForClass(EntryRef, 'EntryRef', VOID, VOID, [Entry]);
function containsAllEntries(m) {
  var tmp$ret$0;
  $l$block_0: {
    // Inline function 'kotlin.collections.all' call
    var tmp;
    if (isInterface(m, Collection)) {
      tmp = m.l();
    } else {
      tmp = false;
    }
    if (tmp) {
      tmp$ret$0 = true;
      break $l$block_0;
    }
    var tmp0_iterator = m.g();
    while (tmp0_iterator.h()) {
      var element = tmp0_iterator.i();
      // Inline function 'kotlin.collections.InternalMap.containsAllEntries.<anonymous>' call
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      var entry = element;
      var tmp_0;
      if (!(entry == null) ? isInterface(entry, Entry) : false) {
        tmp_0 = this.r5(entry);
      } else {
        tmp_0 = false;
      }
      if (!tmp_0) {
        tmp$ret$0 = false;
        break $l$block_0;
      }
    }
    tmp$ret$0 = true;
  }
  return tmp$ret$0;
}
initMetadataForInterface(InternalMap, 'InternalMap');
initMetadataForClass(InternalHashMap, 'InternalHashMap', InternalHashMap_init_$Create$, VOID, [InternalMap]);
initMetadataForObject(EmptyHolder, 'EmptyHolder');
initMetadataForClass(LinkedHashMap, 'LinkedHashMap', LinkedHashMap_init_$Create$, HashMap, [HashMap, KtMap]);
initMetadataForClass(LinkedHashSet, 'LinkedHashSet', LinkedHashSet_init_$Create$, HashSet, [HashSet, MutableIterable, KtSet, Collection]);
initMetadataForClass(Exception, 'Exception', Exception_init_$Create$, Error);
initMetadataForClass(RuntimeException, 'RuntimeException', RuntimeException_init_$Create$, Exception);
initMetadataForClass(IllegalArgumentException, 'IllegalArgumentException', IllegalArgumentException_init_$Create$, RuntimeException);
initMetadataForClass(IndexOutOfBoundsException, 'IndexOutOfBoundsException', IndexOutOfBoundsException_init_$Create$, RuntimeException);
initMetadataForClass(IllegalStateException, 'IllegalStateException', IllegalStateException_init_$Create$, RuntimeException);
initMetadataForClass(UnsupportedOperationException, 'UnsupportedOperationException', UnsupportedOperationException_init_$Create$, RuntimeException);
initMetadataForClass(NoSuchElementException, 'NoSuchElementException', NoSuchElementException_init_$Create$, RuntimeException);
initMetadataForClass(ArithmeticException, 'ArithmeticException', ArithmeticException_init_$Create$, RuntimeException);
initMetadataForClass(ConcurrentModificationException, 'ConcurrentModificationException', ConcurrentModificationException_init_$Create$, RuntimeException);
initMetadataForClass(NullPointerException, 'NullPointerException', NullPointerException_init_$Create$, RuntimeException);
initMetadataForClass(NoWhenBranchMatchedException, 'NoWhenBranchMatchedException', NoWhenBranchMatchedException_init_$Create$, RuntimeException);
initMetadataForClass(ClassCastException, 'ClassCastException', ClassCastException_init_$Create$, RuntimeException);
initMetadataForClass(StringBuilder, 'StringBuilder', StringBuilder_init_$Create$_0, VOID, [CharSequence]);
initMetadataForCompanion(Companion_4);
initMetadataForClass(IteratorImpl_0, 'IteratorImpl');
initMetadataForCompanion(Companion_5);
initMetadataForClass(AbstractList, 'AbstractList', VOID, AbstractCollection, [AbstractCollection, KtList]);
initMetadataForClass(AbstractMap$keys$1$iterator$1);
initMetadataForCompanion(Companion_6);
initMetadataForClass(AbstractSet, 'AbstractSet', VOID, AbstractCollection, [AbstractCollection, KtSet]);
initMetadataForClass(AbstractMap$keys$1, VOID, VOID, AbstractSet);
initMetadataForCompanion(Companion_7);
initMetadataForClass(ArrayAsCollection, 'ArrayAsCollection', VOID, VOID, [Collection]);
initMetadataForObject(EmptyList, 'EmptyList', VOID, VOID, [KtList, RandomAccess]);
initMetadataForObject(EmptyIterator, 'EmptyIterator');
initMetadataForClass(IndexedValue, 'IndexedValue');
initMetadataForClass(IndexingIterable, 'IndexingIterable');
initMetadataForClass(IndexingIterator, 'IndexingIterator');
initMetadataForInterface(MapWithDefault, 'MapWithDefault', VOID, VOID, [KtMap]);
initMetadataForObject(EmptyMap, 'EmptyMap', VOID, VOID, [KtMap]);
initMetadataForClass(IntIterator, 'IntIterator');
initMetadataForClass(CharIterator, 'CharIterator');
initMetadataForObject(EmptySet, 'EmptySet', VOID, VOID, [KtSet]);
initMetadataForClass(EnumEntriesList, 'EnumEntriesList', VOID, AbstractList, [KtList, AbstractList]);
initMetadataForCompanion(Companion_8);
initMetadataForClass(IntProgression, 'IntProgression');
initMetadataForClass(IntRange, 'IntRange', VOID, IntProgression);
initMetadataForClass(IntProgressionIterator, 'IntProgressionIterator', VOID, IntIterator);
initMetadataForCompanion(Companion_9);
initMetadataForClass(DelimitedRangesSequence$iterator$1);
initMetadataForClass(DelimitedRangesSequence, 'DelimitedRangesSequence');
initMetadataForClass(iterator$1, VOID, VOID, CharIterator);
initMetadataForClass(Pair, 'Pair');
initMetadataForClass(Triple, 'Triple');
initMetadataForObject(AgeTools, 'AgeTools');
initMetadataForClass(DayInfo, 'DayInfo');
initMetadataForObject(Almanac, 'Almanac');
initMetadataForClass(Element, 'Element', VOID, Enum);
initMetadataForClass(NapAm, 'NapAm');
initMetadataForObject(CanChi, 'CanChi');
initMetadataForClass(YearAspect, 'YearAspect');
initMetadataForObject(ChartExtras, 'ChartExtras');
initMetadataForClass(Obj, 'Obj', Obj);
initMetadataForObject(ChartJson, 'ChartJson');
initMetadataForClass(PersonFull, 'PersonFull');
initMetadataForClass(CompatSection, 'CompatSection');
initMetadataForObject(CompatDeep, 'CompatDeep');
initMetadataForClass(Result, 'Result');
initMetadataForObject(CompatJson, 'CompatJson');
initMetadataForClass(Side, 'Side');
initMetadataForClass(Pair2, 'Pair2');
initMetadataForObject(CompatPalaces, 'CompatPalaces');
initMetadataForClass(Result_0, 'Result');
initMetadataForObject(CompatParent, 'CompatParent');
initMetadataForObject(CompatReport, 'CompatReport');
initMetadataForClass(T, 'T');
initMetadataForObject(CompatStarTexts, 'CompatStarTexts');
initMetadataForClass(K, 'K');
initMetadataForObject(CompatTexts, 'CompatTexts');
initMetadataForClass(Verdict, 'Verdict', VOID, Enum);
initMetadataForClass(Criterion, 'Criterion');
initMetadataForClass(Person, 'Person');
initMetadataForCompanion(Companion_10);
initMetadataForClass(Kua, 'Kua', VOID, Enum);
initMetadataForClass(DirectionInfo, 'DirectionInfo');
initMetadataForObject(BatTrach, 'BatTrach');
initMetadataForClass(CompatibilityResult, 'CompatibilityResult');
initMetadataForObject(Compatibility, 'Compatibility');
initMetadataForClass(GoodDay, 'GoodDay');
initMetadataForObject(DaySelection, 'DaySelection');
initMetadataForClass(DayTask, 'DayTask');
initMetadataForClass(sam$kotlin_Comparator$0, 'sam$kotlin_Comparator$0', VOID, VOID, [Comparator, FunctionAdapter]);
initMetadataForObject(DayTasks, 'DayTasks');
initMetadataForObject(FengShuiJson, 'FengShuiJson');
initMetadataForClass(HouseFit, 'HouseFit');
initMetadataForClass(RoomAdvice, 'RoomAdvice');
initMetadataForObject(FengShuiPlus, 'FengShuiPlus');
initMetadataForClass(Rating, 'Rating', VOID, Enum);
initMetadataForClass(PalaceReading, 'PalaceReading');
initMetadataForClass(ReadingSection, 'ReadingSection');
initMetadataForClass(MajorText, 'MajorText');
initMetadataForObject(Interpretation, 'Interpretation');
initMetadataForClass(SolarDate, 'SolarDate');
initMetadataForClass(LunarDate, 'LunarDate');
initMetadataForObject(LunarCalendar, 'LunarCalendar');
initMetadataForClass(StarKind, 'StarKind', VOID, Enum);
initMetadataForClass(Brightness, 'Brightness', VOID, Enum);
initMetadataForClass(StarInfo, 'StarInfo');
initMetadataForObject(Stars, 'Stars');
initMetadataForClass(sam$kotlin_Comparator$0_0, 'sam$kotlin_Comparator$0', VOID, VOID, [Comparator, FunctionAdapter]);
initMetadataForObject(TuViCalculator, 'TuViCalculator');
initMetadataForClass(Gender, 'Gender', VOID, Enum);
initMetadataForCompanion(Companion_11);
initMetadataForClass(Cuc, 'Cuc', VOID, Enum);
initMetadataForClass(BirthInput, 'BirthInput');
initMetadataForClass(PlacedStar, 'PlacedStar');
initMetadataForClass(Palace, 'Palace');
initMetadataForClass(TuViChart, 'TuViChart');
initMetadataForClass(Reason, 'Reason');
initMetadataForClass(Candidate, 'Candidate');
initMetadataForClass(sam$kotlin_Comparator$0_1, 'sam$kotlin_Comparator$0', VOID, VOID, [Comparator, FunctionAdapter]);
initMetadataForObject(XongDat, 'XongDat');
initMetadataForClass(Nature, 'Nature', VOID, Enum);
initMetadataForClass(FortuneItem, 'FortuneItem');
initMetadataForClass(YearlyFortuneResult, 'YearlyFortuneResult');
initMetadataForClass(StarDef, 'StarDef');
initMetadataForObject(YearlyFortune, 'YearlyFortune');
//endregion
function CharSequence() {
}
function Comparable() {
}
function Number_0() {
}
function Unit() {
}
protoOf(Unit).toString = function () {
  return 'kotlin.Unit';
};
var Unit_instance;
function Unit_getInstance() {
  return Unit_instance;
}
function filterNotNull(_this__u8e3s4) {
  return filterNotNullTo(_this__u8e3s4, ArrayList_init_$Create$());
}
function contains(_this__u8e3s4, element) {
  return indexOf(_this__u8e3s4, element) >= 0;
}
function toSet(_this__u8e3s4) {
  switch (_this__u8e3s4.length) {
    case 0:
      return emptySet();
    case 1:
      return setOf(_this__u8e3s4[0]);
    default:
      return toCollection(_this__u8e3s4, LinkedHashSet_init_$Create$_1(mapCapacity(_this__u8e3s4.length)));
  }
}
function filterNotNullTo(_this__u8e3s4, destination) {
  var inductionVariable = 0;
  var last = _this__u8e3s4.length;
  while (inductionVariable < last) {
    var element = _this__u8e3s4[inductionVariable];
    inductionVariable = inductionVariable + 1 | 0;
    if (!(element == null)) {
      destination.e(element);
    }
  }
  return destination;
}
function indexOf(_this__u8e3s4, element) {
  if (element == null) {
    var inductionVariable = 0;
    var last = _this__u8e3s4.length - 1 | 0;
    if (inductionVariable <= last)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        if (_this__u8e3s4[index] == null) {
          return index;
        }
      }
       while (inductionVariable <= last);
  } else {
    var inductionVariable_0 = 0;
    var last_0 = _this__u8e3s4.length - 1 | 0;
    if (inductionVariable_0 <= last_0)
      do {
        var index_0 = inductionVariable_0;
        inductionVariable_0 = inductionVariable_0 + 1 | 0;
        if (equals(element, _this__u8e3s4[index_0])) {
          return index_0;
        }
      }
       while (inductionVariable_0 <= last_0);
  }
  return -1;
}
function toCollection(_this__u8e3s4, destination) {
  var inductionVariable = 0;
  var last = _this__u8e3s4.length;
  while (inductionVariable < last) {
    var item = _this__u8e3s4[inductionVariable];
    inductionVariable = inductionVariable + 1 | 0;
    destination.e(item);
  }
  return destination;
}
function get_lastIndex(_this__u8e3s4) {
  return _this__u8e3s4.length - 1 | 0;
}
function joinToString(_this__u8e3s4, separator, prefix, postfix, limit, truncated, transform) {
  separator = separator === VOID ? ', ' : separator;
  prefix = prefix === VOID ? '' : prefix;
  postfix = postfix === VOID ? '' : postfix;
  limit = limit === VOID ? -1 : limit;
  truncated = truncated === VOID ? '...' : truncated;
  transform = transform === VOID ? null : transform;
  return joinTo(_this__u8e3s4, StringBuilder_init_$Create$_0(), separator, prefix, postfix, limit, truncated, transform).toString();
}
function joinTo(_this__u8e3s4, buffer, separator, prefix, postfix, limit, truncated, transform) {
  separator = separator === VOID ? ', ' : separator;
  prefix = prefix === VOID ? '' : prefix;
  postfix = postfix === VOID ? '' : postfix;
  limit = limit === VOID ? -1 : limit;
  truncated = truncated === VOID ? '...' : truncated;
  transform = transform === VOID ? null : transform;
  buffer.f(prefix);
  var count = 0;
  var inductionVariable = 0;
  var last = _this__u8e3s4.length;
  $l$loop: while (inductionVariable < last) {
    var element = _this__u8e3s4[inductionVariable];
    inductionVariable = inductionVariable + 1 | 0;
    count = count + 1 | 0;
    if (count > 1) {
      buffer.f(separator);
    }
    if (limit < 0 || count <= limit) {
      appendElement(buffer, element, transform);
    } else
      break $l$loop;
  }
  if (limit >= 0 && count > limit) {
    buffer.f(truncated);
  }
  buffer.f(postfix);
  return buffer;
}
function getOrNull(_this__u8e3s4, index) {
  return (0 <= index ? index <= (_this__u8e3s4.length - 1 | 0) : false) ? _this__u8e3s4[index] : null;
}
function joinToString_0(_this__u8e3s4, separator, prefix, postfix, limit, truncated, transform) {
  separator = separator === VOID ? ', ' : separator;
  prefix = prefix === VOID ? '' : prefix;
  postfix = postfix === VOID ? '' : postfix;
  limit = limit === VOID ? -1 : limit;
  truncated = truncated === VOID ? '...' : truncated;
  transform = transform === VOID ? null : transform;
  return joinTo_0(_this__u8e3s4, StringBuilder_init_$Create$_0(), separator, prefix, postfix, limit, truncated, transform).toString();
}
function joinTo_0(_this__u8e3s4, buffer, separator, prefix, postfix, limit, truncated, transform) {
  separator = separator === VOID ? ', ' : separator;
  prefix = prefix === VOID ? '' : prefix;
  postfix = postfix === VOID ? '' : postfix;
  limit = limit === VOID ? -1 : limit;
  truncated = truncated === VOID ? '...' : truncated;
  transform = transform === VOID ? null : transform;
  buffer.f(prefix);
  var count = 0;
  var tmp0_iterator = _this__u8e3s4.g();
  $l$loop: while (tmp0_iterator.h()) {
    var element = tmp0_iterator.i();
    count = count + 1 | 0;
    if (count > 1) {
      buffer.f(separator);
    }
    if (limit < 0 || count <= limit) {
      appendElement(buffer, element, transform);
    } else
      break $l$loop;
  }
  if (limit >= 0 && count > limit) {
    buffer.f(truncated);
  }
  buffer.f(postfix);
  return buffer;
}
function plus(_this__u8e3s4, elements) {
  if (isInterface(_this__u8e3s4, Collection))
    return plus_0(_this__u8e3s4, elements);
  var result = ArrayList_init_$Create$();
  addAll(result, _this__u8e3s4);
  addAll(result, elements);
  return result;
}
function intersect(_this__u8e3s4, other) {
  var set = toMutableSet(_this__u8e3s4);
  retainAll(set, other);
  return set;
}
function toSet_0(_this__u8e3s4) {
  if (isInterface(_this__u8e3s4, Collection)) {
    var tmp;
    switch (_this__u8e3s4.j()) {
      case 0:
        tmp = emptySet();
        break;
      case 1:
        var tmp_0;
        if (isInterface(_this__u8e3s4, KtList)) {
          tmp_0 = _this__u8e3s4.k(0);
        } else {
          tmp_0 = _this__u8e3s4.g().i();
        }

        tmp = setOf(tmp_0);
        break;
      default:
        tmp = toCollection_0(_this__u8e3s4, LinkedHashSet_init_$Create$_1(mapCapacity(_this__u8e3s4.j())));
        break;
    }
    return tmp;
  }
  return optimizeReadOnlySet(toCollection_0(_this__u8e3s4, LinkedHashSet_init_$Create$()));
}
function distinct(_this__u8e3s4) {
  return toList(toMutableSet(_this__u8e3s4));
}
function first(_this__u8e3s4) {
  if (isInterface(_this__u8e3s4, KtList))
    return first_0(_this__u8e3s4);
  else {
    var iterator = _this__u8e3s4.g();
    if (!iterator.h())
      throw NoSuchElementException_init_$Create$_0('Collection is empty.');
    return iterator.i();
  }
}
function first_0(_this__u8e3s4) {
  if (_this__u8e3s4.l())
    throw NoSuchElementException_init_$Create$_0('List is empty.');
  return _this__u8e3s4.k(0);
}
function take(_this__u8e3s4, n) {
  // Inline function 'kotlin.require' call
  // Inline function 'kotlin.contracts.contract' call
  if (!(n >= 0)) {
    // Inline function 'kotlin.collections.take.<anonymous>' call
    var message = 'Requested element count ' + n + ' is less than zero.';
    throw IllegalArgumentException_init_$Create$_0(toString_1(message));
  }
  if (n === 0)
    return emptyList();
  if (isInterface(_this__u8e3s4, Collection)) {
    if (n >= _this__u8e3s4.j())
      return toList(_this__u8e3s4);
    if (n === 1)
      return listOf(first(_this__u8e3s4));
  }
  var count = 0;
  var list = ArrayList_init_$Create$_0(n);
  var tmp0_iterator = _this__u8e3s4.g();
  $l$loop: while (tmp0_iterator.h()) {
    var item = tmp0_iterator.i();
    list.e(item);
    count = count + 1 | 0;
    if (count === n)
      break $l$loop;
  }
  return optimizeReadOnlyList(list);
}
function sortedWith(_this__u8e3s4, comparator) {
  if (isInterface(_this__u8e3s4, Collection)) {
    if (_this__u8e3s4.j() <= 1)
      return toList(_this__u8e3s4);
    // Inline function 'kotlin.apply' call
    // Inline function 'kotlin.collections.toTypedArray' call
    var tmp = copyToArray(_this__u8e3s4);
    var this_0 = isArray(tmp) ? tmp : THROW_CCE();
    // Inline function 'kotlin.contracts.contract' call
    // Inline function 'kotlin.collections.sortedWith.<anonymous>' call
    sortWith(this_0, comparator);
    return asList(this_0);
  }
  // Inline function 'kotlin.apply' call
  var this_1 = toMutableList(_this__u8e3s4);
  // Inline function 'kotlin.contracts.contract' call
  // Inline function 'kotlin.collections.sortedWith.<anonymous>' call
  sortWith_0(this_1, comparator);
  return this_1;
}
function plus_0(_this__u8e3s4, elements) {
  if (isInterface(elements, Collection)) {
    var result = ArrayList_init_$Create$_0(_this__u8e3s4.j() + elements.j() | 0);
    result.p(_this__u8e3s4);
    result.p(elements);
    return result;
  } else {
    var result_0 = ArrayList_init_$Create$_1(_this__u8e3s4);
    addAll(result_0, elements);
    return result_0;
  }
}
function toMutableSet(_this__u8e3s4) {
  var tmp;
  if (isInterface(_this__u8e3s4, Collection)) {
    tmp = LinkedHashSet_init_$Create$_0(_this__u8e3s4);
  } else {
    tmp = toCollection_0(_this__u8e3s4, LinkedHashSet_init_$Create$());
  }
  return tmp;
}
function toCollection_0(_this__u8e3s4, destination) {
  var tmp0_iterator = _this__u8e3s4.g();
  while (tmp0_iterator.h()) {
    var item = tmp0_iterator.i();
    destination.e(item);
  }
  return destination;
}
function toList(_this__u8e3s4) {
  if (isInterface(_this__u8e3s4, Collection)) {
    var tmp;
    switch (_this__u8e3s4.j()) {
      case 0:
        tmp = emptyList();
        break;
      case 1:
        var tmp_0;
        if (isInterface(_this__u8e3s4, KtList)) {
          tmp_0 = _this__u8e3s4.k(0);
        } else {
          tmp_0 = _this__u8e3s4.g().i();
        }

        tmp = listOf(tmp_0);
        break;
      default:
        tmp = toMutableList_0(_this__u8e3s4);
        break;
    }
    return tmp;
  }
  return optimizeReadOnlyList(toMutableList(_this__u8e3s4));
}
function toMutableList(_this__u8e3s4) {
  if (isInterface(_this__u8e3s4, Collection))
    return toMutableList_0(_this__u8e3s4);
  return toCollection_0(_this__u8e3s4, ArrayList_init_$Create$());
}
function toMutableList_0(_this__u8e3s4) {
  return ArrayList_init_$Create$_1(_this__u8e3s4);
}
function single(_this__u8e3s4) {
  if (isInterface(_this__u8e3s4, KtList))
    return single_0(_this__u8e3s4);
  else {
    var iterator = _this__u8e3s4.g();
    if (!iterator.h())
      throw NoSuchElementException_init_$Create$_0('Collection is empty.');
    var single = iterator.i();
    if (iterator.h())
      throw IllegalArgumentException_init_$Create$_0('Collection has more than one element.');
    return single;
  }
}
function single_0(_this__u8e3s4) {
  var tmp;
  switch (_this__u8e3s4.j()) {
    case 0:
      throw NoSuchElementException_init_$Create$_0('List is empty.');
    case 1:
      tmp = _this__u8e3s4.k(0);
      break;
    default:
      throw IllegalArgumentException_init_$Create$_0('List has more than one element.');
  }
  return tmp;
}
function until(_this__u8e3s4, to) {
  if (to <= -2147483648)
    return Companion_getInstance_8().q_1;
  return numberRangeToNumber(_this__u8e3s4, to - 1 | 0);
}
function coerceIn(_this__u8e3s4, minimumValue, maximumValue) {
  if (minimumValue > maximumValue)
    throw IllegalArgumentException_init_$Create$_0('Cannot coerce value to an empty range: maximum ' + maximumValue + ' is less than minimum ' + minimumValue + '.');
  if (_this__u8e3s4 < minimumValue)
    return minimumValue;
  if (_this__u8e3s4 > maximumValue)
    return maximumValue;
  return _this__u8e3s4;
}
function coerceIn_0(_this__u8e3s4, minimumValue, maximumValue) {
  if (minimumValue > maximumValue)
    throw IllegalArgumentException_init_$Create$_0('Cannot coerce value to an empty range: maximum ' + maximumValue + ' is less than minimum ' + minimumValue + '.');
  if (_this__u8e3s4 < minimumValue)
    return minimumValue;
  if (_this__u8e3s4 > maximumValue)
    return maximumValue;
  return _this__u8e3s4;
}
function coerceAtLeast(_this__u8e3s4, minimumValue) {
  return _this__u8e3s4 < minimumValue ? minimumValue : _this__u8e3s4;
}
function coerceAtMost(_this__u8e3s4, maximumValue) {
  return _this__u8e3s4 > maximumValue ? maximumValue : _this__u8e3s4;
}
function downTo(_this__u8e3s4, to) {
  return Companion_instance_9.r(_this__u8e3s4, to, -1);
}
function asIterable(_this__u8e3s4) {
  // Inline function 'kotlin.collections.Iterable' call
  return new _no_name_provided__qut3iv(_this__u8e3s4);
}
function _no_name_provided__qut3iv($this_asIterable) {
  this.s_1 = $this_asIterable;
}
protoOf(_no_name_provided__qut3iv).g = function () {
  // Inline function 'kotlin.sequences.asIterable.<anonymous>' call
  return this.s_1.g();
};
function withIndex(_this__u8e3s4) {
  return new IndexingIterable(withIndex$lambda(_this__u8e3s4));
}
function withIndex$lambda($this_withIndex) {
  return function () {
    return iterator($this_withIndex);
  };
}
function _Char___init__impl__6a9atx(value) {
  return value;
}
function _get_value__a43j40($this) {
  return $this;
}
function _Char___init__impl__6a9atx_0(code) {
  // Inline function 'kotlin.UShort.toInt' call
  var tmp$ret$0 = _UShort___get_data__impl__g0245(code) & 65535;
  return _Char___init__impl__6a9atx(tmp$ret$0);
}
function Char__compareTo_impl_ypi4mb($this, other) {
  return _get_value__a43j40($this) - _get_value__a43j40(other) | 0;
}
function Char__compareTo_impl_ypi4mb_0($this, other) {
  return Char__compareTo_impl_ypi4mb($this.t_1, other instanceof Char ? other.t_1 : THROW_CCE());
}
function Char__minus_impl_a2frrh($this, other) {
  return _get_value__a43j40($this) - _get_value__a43j40(other) | 0;
}
function Char__toInt_impl_vasixd($this) {
  return _get_value__a43j40($this);
}
function toString($this) {
  // Inline function 'kotlin.js.unsafeCast' call
  return String.fromCharCode(_get_value__a43j40($this));
}
function Char__equals_impl_x6719k($this, other) {
  if (!(other instanceof Char))
    return false;
  return _get_value__a43j40($this) === _get_value__a43j40(other.t_1);
}
function Char__hashCode_impl_otmys($this) {
  return _get_value__a43j40($this);
}
function Companion() {
  Companion_instance = this;
  this.u_1 = _Char___init__impl__6a9atx(0);
  this.v_1 = _Char___init__impl__6a9atx(65535);
  this.w_1 = _Char___init__impl__6a9atx(55296);
  this.x_1 = _Char___init__impl__6a9atx(56319);
  this.y_1 = _Char___init__impl__6a9atx(56320);
  this.z_1 = _Char___init__impl__6a9atx(57343);
  this.a1_1 = _Char___init__impl__6a9atx(55296);
  this.b1_1 = _Char___init__impl__6a9atx(57343);
  this.c1_1 = 2;
  this.d1_1 = 16;
}
var Companion_instance;
function Companion_getInstance() {
  if (Companion_instance == null)
    new Companion();
  return Companion_instance;
}
function Char(value) {
  Companion_getInstance();
  this.t_1 = value;
}
protoOf(Char).e1 = function (other) {
  return Char__compareTo_impl_ypi4mb(this.t_1, other);
};
protoOf(Char).d = function (other) {
  return Char__compareTo_impl_ypi4mb_0(this, other);
};
protoOf(Char).toString = function () {
  return toString(this.t_1);
};
protoOf(Char).equals = function (other) {
  return Char__equals_impl_x6719k(this.t_1, other);
};
protoOf(Char).hashCode = function () {
  return Char__hashCode_impl_otmys(this.t_1);
};
function KtList() {
}
function Collection() {
}
function Entry() {
}
function KtMap() {
}
function KtSet() {
}
function MutableIterable() {
}
function Companion_0() {
}
var Companion_instance_0;
function Companion_getInstance_0() {
  return Companion_instance_0;
}
function Enum(name, ordinal) {
  this.o1_1 = name;
  this.p1_1 = ordinal;
}
protoOf(Enum).q1 = function (other) {
  return compareTo(this.p1_1, other.p1_1);
};
protoOf(Enum).d = function (other) {
  return this.q1(other instanceof Enum ? other : THROW_CCE());
};
protoOf(Enum).equals = function (other) {
  return this === other;
};
protoOf(Enum).hashCode = function () {
  return identityHashCode(this);
};
protoOf(Enum).toString = function () {
  return this.o1_1;
};
function toString_0(_this__u8e3s4) {
  var tmp1_elvis_lhs = _this__u8e3s4 == null ? null : toString_1(_this__u8e3s4);
  return tmp1_elvis_lhs == null ? 'null' : tmp1_elvis_lhs;
}
function Companion_1() {
  Companion_instance_1 = this;
  this.r1_1 = new Long(0, -2147483648);
  this.s1_1 = new Long(-1, 2147483647);
  this.t1_1 = 8;
  this.u1_1 = 64;
}
var Companion_instance_1;
function Companion_getInstance_1() {
  if (Companion_instance_1 == null)
    new Companion_1();
  return Companion_instance_1;
}
function Long(low, high) {
  Companion_getInstance_1();
  Number_0.call(this);
  this.v1_1 = low;
  this.w1_1 = high;
}
protoOf(Long).x1 = function (other) {
  return compare(this, other);
};
protoOf(Long).d = function (other) {
  return this.x1(other instanceof Long ? other : THROW_CCE());
};
protoOf(Long).y1 = function (other) {
  return add(this, other);
};
protoOf(Long).z1 = function (other) {
  return divide(this, other);
};
protoOf(Long).a2 = function () {
  return this.b2().y1(new Long(1, 0));
};
protoOf(Long).b2 = function () {
  return new Long(~this.v1_1, ~this.w1_1);
};
protoOf(Long).c2 = function () {
  return this.v1_1;
};
protoOf(Long).d2 = function () {
  return toNumber(this);
};
protoOf(Long).toString = function () {
  return toStringImpl(this, 10);
};
protoOf(Long).equals = function (other) {
  var tmp;
  if (other instanceof Long) {
    tmp = equalsLong(this, other);
  } else {
    tmp = false;
  }
  return tmp;
};
protoOf(Long).hashCode = function () {
  return hashCode_0(this);
};
protoOf(Long).valueOf = function () {
  return this.d2();
};
function implement(interfaces) {
  var maxSize = 1;
  var masks = [];
  var inductionVariable = 0;
  var last = interfaces.length;
  while (inductionVariable < last) {
    var i = interfaces[inductionVariable];
    inductionVariable = inductionVariable + 1 | 0;
    var currentSize = maxSize;
    var tmp1_elvis_lhs = i.prototype.$imask$;
    var imask = tmp1_elvis_lhs == null ? i.$imask$ : tmp1_elvis_lhs;
    if (!(imask == null)) {
      masks.push(imask);
      currentSize = imask.length;
    }
    var iid = i.$metadata$.iid;
    var tmp;
    if (iid == null) {
      tmp = null;
    } else {
      // Inline function 'kotlin.let' call
      // Inline function 'kotlin.contracts.contract' call
      // Inline function 'kotlin.js.implement.<anonymous>' call
      tmp = bitMaskWith(iid);
    }
    var iidImask = tmp;
    if (!(iidImask == null)) {
      masks.push(iidImask);
      currentSize = Math.max(currentSize, iidImask.length);
    }
    if (currentSize > maxSize) {
      maxSize = currentSize;
    }
  }
  return compositeBitMask(maxSize, masks);
}
function bitMaskWith(activeBit) {
  var numberIndex = activeBit >> 5;
  var intArray = new Int32Array(numberIndex + 1 | 0);
  var positionInNumber = activeBit & 31;
  var numberWithSettledBit = 1 << positionInNumber;
  intArray[numberIndex] = intArray[numberIndex] | numberWithSettledBit;
  return intArray;
}
function compositeBitMask(capacity, masks) {
  var tmp = 0;
  var tmp_0 = new Int32Array(capacity);
  while (tmp < capacity) {
    var tmp_1 = tmp;
    var result = 0;
    var inductionVariable = 0;
    var last = masks.length;
    while (inductionVariable < last) {
      var mask = masks[inductionVariable];
      inductionVariable = inductionVariable + 1 | 0;
      if (tmp_1 < mask.length) {
        result = result | mask[tmp_1];
      }
    }
    tmp_0[tmp_1] = result;
    tmp = tmp + 1 | 0;
  }
  return tmp_0;
}
function isBitSet(_this__u8e3s4, possibleActiveBit) {
  var numberIndex = possibleActiveBit >> 5;
  if (numberIndex > _this__u8e3s4.length)
    return false;
  var positionInNumber = possibleActiveBit & 31;
  var numberWithSettledBit = 1 << positionInNumber;
  return !((_this__u8e3s4[numberIndex] & numberWithSettledBit) === 0);
}
function FunctionAdapter() {
}
function fillArrayVal(array, initValue) {
  var inductionVariable = 0;
  var last = array.length - 1 | 0;
  if (inductionVariable <= last)
    do {
      var i = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      array[i] = initValue;
    }
     while (!(i === last));
  return array;
}
function arrayIterator(array) {
  return new arrayIterator$1(array);
}
function arrayIterator$1($array) {
  this.g2_1 = $array;
  this.f2_1 = 0;
}
protoOf(arrayIterator$1).h = function () {
  return !(this.f2_1 === this.g2_1.length);
};
protoOf(arrayIterator$1).i = function () {
  var tmp;
  if (!(this.f2_1 === this.g2_1.length)) {
    var tmp1 = this.f2_1;
    this.f2_1 = tmp1 + 1 | 0;
    tmp = this.g2_1[tmp1];
  } else {
    throw NoSuchElementException_init_$Create$_0('' + this.f2_1);
  }
  return tmp;
};
function get_buf() {
  _init_properties_bitUtils_kt__nfcg4k();
  return buf;
}
var buf;
function get_bufFloat64() {
  _init_properties_bitUtils_kt__nfcg4k();
  return bufFloat64;
}
var bufFloat64;
var bufFloat32;
function get_bufInt32() {
  _init_properties_bitUtils_kt__nfcg4k();
  return bufInt32;
}
var bufInt32;
function get_lowIndex() {
  _init_properties_bitUtils_kt__nfcg4k();
  return lowIndex;
}
var lowIndex;
function get_highIndex() {
  _init_properties_bitUtils_kt__nfcg4k();
  return highIndex;
}
var highIndex;
function getNumberHashCode(obj) {
  _init_properties_bitUtils_kt__nfcg4k();
  // Inline function 'kotlin.js.unsafeCast' call
  // Inline function 'kotlin.js.jsBitwiseOr' call
  // Inline function 'kotlin.js.asDynamic' call
  if ((obj | 0) === obj) {
    return numberToInt(obj);
  }
  get_bufFloat64()[0] = obj;
  return imul_0(get_bufInt32()[get_highIndex()], 31) + get_bufInt32()[get_lowIndex()] | 0;
}
var properties_initialized_bitUtils_kt_i2bo3e;
function _init_properties_bitUtils_kt__nfcg4k() {
  if (!properties_initialized_bitUtils_kt_i2bo3e) {
    properties_initialized_bitUtils_kt_i2bo3e = true;
    buf = new ArrayBuffer(8);
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    bufFloat64 = new Float64Array(get_buf());
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    bufFloat32 = new Float32Array(get_buf());
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    bufInt32 = new Int32Array(get_buf());
    // Inline function 'kotlin.run' call
    // Inline function 'kotlin.contracts.contract' call
    // Inline function 'kotlin.js.lowIndex.<anonymous>' call
    get_bufFloat64()[0] = -1.0;
    lowIndex = !(get_bufInt32()[0] === 0) ? 1 : 0;
    highIndex = 1 - get_lowIndex() | 0;
  }
}
function charSequenceGet(a, index) {
  var tmp;
  if (isString(a)) {
    // Inline function 'kotlin.Char' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    var code = a.charCodeAt(index);
    var tmp_0;
    // Inline function 'kotlin.code' call
    var this_0 = _Char___init__impl__6a9atx(0);
    if (code < Char__toInt_impl_vasixd(this_0)) {
      tmp_0 = true;
    } else {
      // Inline function 'kotlin.code' call
      var this_1 = _Char___init__impl__6a9atx(65535);
      tmp_0 = code > Char__toInt_impl_vasixd(this_1);
    }
    if (tmp_0) {
      throw IllegalArgumentException_init_$Create$_0('Invalid Char code: ' + code);
    }
    tmp = numberToChar(code);
  } else {
    tmp = a.b(index);
  }
  return tmp;
}
function isString(a) {
  return typeof a === 'string';
}
function charSequenceLength(a) {
  var tmp;
  if (isString(a)) {
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    tmp = a.length;
  } else {
    tmp = a.a();
  }
  return tmp;
}
function charSequenceSubSequence(a, startIndex, endIndex) {
  var tmp;
  if (isString(a)) {
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    tmp = a.substring(startIndex, endIndex);
  } else {
    tmp = a.c(startIndex, endIndex);
  }
  return tmp;
}
function arrayToString(array) {
  return joinToString(array, ', ', '[', ']', VOID, VOID, arrayToString$lambda);
}
function arrayToString$lambda(it) {
  return toString_1(it);
}
function compareTo(a, b) {
  var tmp;
  switch (typeof a) {
    case 'number':
      var tmp_0;
      if (typeof b === 'number') {
        tmp_0 = doubleCompareTo(a, b);
      } else {
        if (b instanceof Long) {
          tmp_0 = doubleCompareTo(a, b.d2());
        } else {
          tmp_0 = primitiveCompareTo(a, b);
        }
      }

      tmp = tmp_0;
      break;
    case 'string':
    case 'boolean':
      tmp = primitiveCompareTo(a, b);
      break;
    default:
      tmp = compareToDoNotIntrinsicify(a, b);
      break;
  }
  return tmp;
}
function doubleCompareTo(a, b) {
  var tmp;
  if (a < b) {
    tmp = -1;
  } else if (a > b) {
    tmp = 1;
  } else if (a === b) {
    var tmp_0;
    if (a !== 0) {
      tmp_0 = 0;
    } else {
      // Inline function 'kotlin.js.asDynamic' call
      var ia = 1 / a;
      var tmp_1;
      // Inline function 'kotlin.js.asDynamic' call
      if (ia === 1 / b) {
        tmp_1 = 0;
      } else {
        if (ia < 0) {
          tmp_1 = -1;
        } else {
          tmp_1 = 1;
        }
      }
      tmp_0 = tmp_1;
    }
    tmp = tmp_0;
  } else if (a !== a) {
    tmp = b !== b ? 0 : 1;
  } else {
    tmp = -1;
  }
  return tmp;
}
function primitiveCompareTo(a, b) {
  return a < b ? -1 : a > b ? 1 : 0;
}
function compareToDoNotIntrinsicify(a, b) {
  return a.d(b);
}
function identityHashCode(obj) {
  return getObjectHashCode(obj);
}
function getObjectHashCode(obj) {
  // Inline function 'kotlin.js.jsIn' call
  if (!('kotlinHashCodeValue$' in obj)) {
    var hash = calculateRandomHash();
    var descriptor = new Object();
    descriptor.value = hash;
    descriptor.enumerable = false;
    Object.defineProperty(obj, 'kotlinHashCodeValue$', descriptor);
  }
  // Inline function 'kotlin.js.unsafeCast' call
  return obj['kotlinHashCodeValue$'];
}
function calculateRandomHash() {
  // Inline function 'kotlin.js.jsBitwiseOr' call
  return Math.random() * 4.294967296E9 | 0;
}
function objectCreate(proto) {
  proto = proto === VOID ? null : proto;
  return Object.create(proto);
}
function defineProp(obj, name, getter, setter) {
  return Object.defineProperty(obj, name, {configurable: true, get: getter, set: setter});
}
function toString_1(o) {
  var tmp;
  if (o == null) {
    tmp = 'null';
  } else if (isArrayish(o)) {
    tmp = '[...]';
  } else if (!(typeof o.toString === 'function')) {
    tmp = anyToString(o);
  } else {
    // Inline function 'kotlin.js.unsafeCast' call
    tmp = o.toString();
  }
  return tmp;
}
function anyToString(o) {
  return Object.prototype.toString.call(o);
}
function hashCode(obj) {
  if (obj == null)
    return 0;
  var typeOf = typeof obj;
  var tmp;
  switch (typeOf) {
    case 'object':
      tmp = 'function' === typeof obj.hashCode ? obj.hashCode() : getObjectHashCode(obj);
      break;
    case 'function':
      tmp = getObjectHashCode(obj);
      break;
    case 'number':
      tmp = getNumberHashCode(obj);
      break;
    case 'boolean':
      // Inline function 'kotlin.js.unsafeCast' call

      tmp = getBooleanHashCode(obj);
      break;
    case 'string':
      tmp = getStringHashCode(String(obj));
      break;
    case 'bigint':
      tmp = getBigIntHashCode(obj);
      break;
    case 'symbol':
      tmp = getSymbolHashCode(obj);
      break;
    default:
      tmp = function () {
        throw new Error('Unexpected typeof `' + typeOf + '`');
      }();
      break;
  }
  return tmp;
}
function getBooleanHashCode(value) {
  return value ? 1231 : 1237;
}
function getStringHashCode(str) {
  var hash = 0;
  var length = str.length;
  var inductionVariable = 0;
  var last = length - 1 | 0;
  if (inductionVariable <= last)
    do {
      var i = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      // Inline function 'kotlin.js.asDynamic' call
      var code = str.charCodeAt(i);
      hash = imul_0(hash, 31) + code | 0;
    }
     while (!(i === last));
  return hash;
}
function getBigIntHashCode(value) {
  var shiftNumber = BigInt(32);
  var MASK = BigInt(4.294967295E9);
  var bigNumber = value < 0 ? -value : value;
  var hashCode = 0;
  var signum = value < 0 ? -1 : 1;
  while (bigNumber != 0) {
    // Inline function 'kotlin.js.unsafeCast' call
    var chunk = Number(bigNumber & MASK);
    hashCode = imul_0(31, hashCode) + chunk | 0;
    bigNumber = bigNumber >> shiftNumber;
  }
  return imul_0(hashCode, signum);
}
function getSymbolHashCode(value) {
  var hashCodeMap = symbolIsSharable(value) ? getSymbolMap() : getSymbolWeakMap();
  var cachedHashCode = hashCodeMap.get(value);
  if (cachedHashCode !== VOID)
    return cachedHashCode;
  var hash = calculateRandomHash();
  hashCodeMap.set(value, hash);
  return hash;
}
function symbolIsSharable(symbol) {
  return Symbol.keyFor(symbol) != VOID;
}
function getSymbolMap() {
  if (symbolMap === VOID) {
    symbolMap = new Map();
  }
  return symbolMap;
}
function getSymbolWeakMap() {
  if (symbolWeakMap === VOID) {
    symbolWeakMap = new WeakMap();
  }
  return symbolWeakMap;
}
var symbolMap;
var symbolWeakMap;
function equals(obj1, obj2) {
  if (obj1 == null) {
    return obj2 == null;
  }
  if (obj2 == null) {
    return false;
  }
  if (typeof obj1 === 'object' && typeof obj1.equals === 'function') {
    return obj1.equals(obj2);
  }
  if (obj1 !== obj1) {
    return obj2 !== obj2;
  }
  if (typeof obj1 === 'number' && typeof obj2 === 'number') {
    var tmp;
    if (obj1 === obj2) {
      var tmp_0;
      if (obj1 !== 0) {
        tmp_0 = true;
      } else {
        // Inline function 'kotlin.js.asDynamic' call
        var tmp_1 = 1 / obj1;
        // Inline function 'kotlin.js.asDynamic' call
        tmp_0 = tmp_1 === 1 / obj2;
      }
      tmp = tmp_0;
    } else {
      tmp = false;
    }
    return tmp;
  }
  return obj1 === obj2;
}
function boxIntrinsic(x) {
  var message = 'Should be lowered';
  throw IllegalStateException_init_$Create$_0(toString_1(message));
}
function unboxIntrinsic(x) {
  var message = 'Should be lowered';
  throw IllegalStateException_init_$Create$_0(toString_1(message));
}
function captureStack(instance, constructorFunction) {
  if (Error.captureStackTrace != null) {
    Error.captureStackTrace(instance, constructorFunction);
  } else {
    // Inline function 'kotlin.js.asDynamic' call
    instance.stack = (new Error()).stack;
  }
}
function protoOf(constructor) {
  return constructor.prototype;
}
function extendThrowable(this_, message, cause) {
  Error.call(this_);
  setPropertiesToThrowableInstance(this_, message, cause);
}
function setPropertiesToThrowableInstance(this_, message, cause) {
  var errorInfo = calculateErrorInfo(Object.getPrototypeOf(this_));
  if ((errorInfo & 1) === 0) {
    var tmp;
    if (message == null) {
      var tmp_0;
      if (!(message === null)) {
        var tmp1_elvis_lhs = cause == null ? null : cause.toString();
        tmp_0 = tmp1_elvis_lhs == null ? VOID : tmp1_elvis_lhs;
      } else {
        tmp_0 = VOID;
      }
      tmp = tmp_0;
    } else {
      tmp = message;
    }
    this_.message = tmp;
  }
  if ((errorInfo & 2) === 0) {
    this_.cause = cause;
  }
  this_.name = Object.getPrototypeOf(this_).constructor.name;
}
function ensureNotNull(v) {
  var tmp;
  if (v == null) {
    THROW_NPE();
  } else {
    tmp = v;
  }
  return tmp;
}
function THROW_NPE() {
  throw NullPointerException_init_$Create$();
}
function noWhenBranchMatchedException() {
  throw NoWhenBranchMatchedException_init_$Create$();
}
function THROW_CCE() {
  throw ClassCastException_init_$Create$();
}
function get_ZERO() {
  _init_properties_longJs_kt__elc2w5();
  return ZERO;
}
var ZERO;
function get_ONE() {
  _init_properties_longJs_kt__elc2w5();
  return ONE;
}
var ONE;
function get_NEG_ONE() {
  _init_properties_longJs_kt__elc2w5();
  return NEG_ONE;
}
var NEG_ONE;
function get_MAX_VALUE() {
  _init_properties_longJs_kt__elc2w5();
  return MAX_VALUE;
}
var MAX_VALUE;
function get_MIN_VALUE() {
  _init_properties_longJs_kt__elc2w5();
  return MIN_VALUE;
}
var MIN_VALUE;
function get_TWO_PWR_24_() {
  _init_properties_longJs_kt__elc2w5();
  return TWO_PWR_24_;
}
var TWO_PWR_24_;
function compare(_this__u8e3s4, other) {
  _init_properties_longJs_kt__elc2w5();
  if (equalsLong(_this__u8e3s4, other)) {
    return 0;
  }
  var thisNeg = isNegative(_this__u8e3s4);
  var otherNeg = isNegative(other);
  return thisNeg && !otherNeg ? -1 : !thisNeg && otherNeg ? 1 : isNegative(subtract(_this__u8e3s4, other)) ? -1 : 1;
}
function add(_this__u8e3s4, other) {
  _init_properties_longJs_kt__elc2w5();
  var a48 = _this__u8e3s4.w1_1 >>> 16 | 0;
  var a32 = _this__u8e3s4.w1_1 & 65535;
  var a16 = _this__u8e3s4.v1_1 >>> 16 | 0;
  var a00 = _this__u8e3s4.v1_1 & 65535;
  var b48 = other.w1_1 >>> 16 | 0;
  var b32 = other.w1_1 & 65535;
  var b16 = other.v1_1 >>> 16 | 0;
  var b00 = other.v1_1 & 65535;
  var c48 = 0;
  var c32 = 0;
  var c16 = 0;
  var c00 = 0;
  c00 = c00 + (a00 + b00 | 0) | 0;
  c16 = c16 + (c00 >>> 16 | 0) | 0;
  c00 = c00 & 65535;
  c16 = c16 + (a16 + b16 | 0) | 0;
  c32 = c32 + (c16 >>> 16 | 0) | 0;
  c16 = c16 & 65535;
  c32 = c32 + (a32 + b32 | 0) | 0;
  c48 = c48 + (c32 >>> 16 | 0) | 0;
  c32 = c32 & 65535;
  c48 = c48 + (a48 + b48 | 0) | 0;
  c48 = c48 & 65535;
  return new Long(c16 << 16 | c00, c48 << 16 | c32);
}
function subtract(_this__u8e3s4, other) {
  _init_properties_longJs_kt__elc2w5();
  return add(_this__u8e3s4, other.a2());
}
function multiply(_this__u8e3s4, other) {
  _init_properties_longJs_kt__elc2w5();
  if (isZero(_this__u8e3s4)) {
    return get_ZERO();
  } else if (isZero(other)) {
    return get_ZERO();
  }
  if (equalsLong(_this__u8e3s4, get_MIN_VALUE())) {
    return isOdd(other) ? get_MIN_VALUE() : get_ZERO();
  } else if (equalsLong(other, get_MIN_VALUE())) {
    return isOdd(_this__u8e3s4) ? get_MIN_VALUE() : get_ZERO();
  }
  if (isNegative(_this__u8e3s4)) {
    var tmp;
    if (isNegative(other)) {
      tmp = multiply(negate(_this__u8e3s4), negate(other));
    } else {
      tmp = negate(multiply(negate(_this__u8e3s4), other));
    }
    return tmp;
  } else if (isNegative(other)) {
    return negate(multiply(_this__u8e3s4, negate(other)));
  }
  if (lessThan(_this__u8e3s4, get_TWO_PWR_24_()) && lessThan(other, get_TWO_PWR_24_())) {
    return fromNumber(toNumber(_this__u8e3s4) * toNumber(other));
  }
  var a48 = _this__u8e3s4.w1_1 >>> 16 | 0;
  var a32 = _this__u8e3s4.w1_1 & 65535;
  var a16 = _this__u8e3s4.v1_1 >>> 16 | 0;
  var a00 = _this__u8e3s4.v1_1 & 65535;
  var b48 = other.w1_1 >>> 16 | 0;
  var b32 = other.w1_1 & 65535;
  var b16 = other.v1_1 >>> 16 | 0;
  var b00 = other.v1_1 & 65535;
  var c48 = 0;
  var c32 = 0;
  var c16 = 0;
  var c00 = 0;
  c00 = c00 + imul_0(a00, b00) | 0;
  c16 = c16 + (c00 >>> 16 | 0) | 0;
  c00 = c00 & 65535;
  c16 = c16 + imul_0(a16, b00) | 0;
  c32 = c32 + (c16 >>> 16 | 0) | 0;
  c16 = c16 & 65535;
  c16 = c16 + imul_0(a00, b16) | 0;
  c32 = c32 + (c16 >>> 16 | 0) | 0;
  c16 = c16 & 65535;
  c32 = c32 + imul_0(a32, b00) | 0;
  c48 = c48 + (c32 >>> 16 | 0) | 0;
  c32 = c32 & 65535;
  c32 = c32 + imul_0(a16, b16) | 0;
  c48 = c48 + (c32 >>> 16 | 0) | 0;
  c32 = c32 & 65535;
  c32 = c32 + imul_0(a00, b32) | 0;
  c48 = c48 + (c32 >>> 16 | 0) | 0;
  c32 = c32 & 65535;
  c48 = c48 + (((imul_0(a48, b00) + imul_0(a32, b16) | 0) + imul_0(a16, b32) | 0) + imul_0(a00, b48) | 0) | 0;
  c48 = c48 & 65535;
  return new Long(c16 << 16 | c00, c48 << 16 | c32);
}
function divide(_this__u8e3s4, other) {
  _init_properties_longJs_kt__elc2w5();
  if (isZero(other)) {
    throw Exception_init_$Create$_0('division by zero');
  } else if (isZero(_this__u8e3s4)) {
    return get_ZERO();
  }
  if (equalsLong(_this__u8e3s4, get_MIN_VALUE())) {
    if (equalsLong(other, get_ONE()) || equalsLong(other, get_NEG_ONE())) {
      return get_MIN_VALUE();
    } else if (equalsLong(other, get_MIN_VALUE())) {
      return get_ONE();
    } else {
      var halfThis = shiftRight(_this__u8e3s4, 1);
      var approx = shiftLeft(halfThis.z1(other), 1);
      if (equalsLong(approx, get_ZERO())) {
        return isNegative(other) ? get_ONE() : get_NEG_ONE();
      } else {
        var rem = subtract(_this__u8e3s4, multiply(other, approx));
        return add(approx, rem.z1(other));
      }
    }
  } else if (equalsLong(other, get_MIN_VALUE())) {
    return get_ZERO();
  }
  if (isNegative(_this__u8e3s4)) {
    var tmp;
    if (isNegative(other)) {
      tmp = negate(_this__u8e3s4).z1(negate(other));
    } else {
      tmp = negate(negate(_this__u8e3s4).z1(other));
    }
    return tmp;
  } else if (isNegative(other)) {
    return negate(_this__u8e3s4.z1(negate(other)));
  }
  var res = get_ZERO();
  var rem_0 = _this__u8e3s4;
  while (greaterThanOrEqual(rem_0, other)) {
    var approxDouble = toNumber(rem_0) / toNumber(other);
    var approx2 = Math.max(1.0, Math.floor(approxDouble));
    var log2 = Math.ceil(Math.log(approx2) / Math.LN2);
    var delta = log2 <= 48 ? 1.0 : Math.pow(2.0, log2 - 48);
    var approxRes = fromNumber(approx2);
    var approxRem = multiply(approxRes, other);
    while (isNegative(approxRem) || greaterThan(approxRem, rem_0)) {
      approx2 = approx2 - delta;
      approxRes = fromNumber(approx2);
      approxRem = multiply(approxRes, other);
    }
    if (isZero(approxRes)) {
      approxRes = get_ONE();
    }
    res = add(res, approxRes);
    rem_0 = subtract(rem_0, approxRem);
  }
  return res;
}
function shiftLeft(_this__u8e3s4, numBits) {
  _init_properties_longJs_kt__elc2w5();
  var numBits_0 = numBits & 63;
  if (numBits_0 === 0) {
    return _this__u8e3s4;
  } else {
    if (numBits_0 < 32) {
      return new Long(_this__u8e3s4.v1_1 << numBits_0, _this__u8e3s4.w1_1 << numBits_0 | (_this__u8e3s4.v1_1 >>> (32 - numBits_0 | 0) | 0));
    } else {
      return new Long(0, _this__u8e3s4.v1_1 << (numBits_0 - 32 | 0));
    }
  }
}
function shiftRight(_this__u8e3s4, numBits) {
  _init_properties_longJs_kt__elc2w5();
  var numBits_0 = numBits & 63;
  if (numBits_0 === 0) {
    return _this__u8e3s4;
  } else {
    if (numBits_0 < 32) {
      return new Long(_this__u8e3s4.v1_1 >>> numBits_0 | 0 | _this__u8e3s4.w1_1 << (32 - numBits_0 | 0), _this__u8e3s4.w1_1 >> numBits_0);
    } else {
      return new Long(_this__u8e3s4.w1_1 >> (numBits_0 - 32 | 0), _this__u8e3s4.w1_1 >= 0 ? 0 : -1);
    }
  }
}
function toNumber(_this__u8e3s4) {
  _init_properties_longJs_kt__elc2w5();
  return _this__u8e3s4.w1_1 * 4.294967296E9 + getLowBitsUnsigned(_this__u8e3s4);
}
function toStringImpl(_this__u8e3s4, radix) {
  _init_properties_longJs_kt__elc2w5();
  if (radix < 2 || 36 < radix) {
    throw Exception_init_$Create$_0('radix out of range: ' + radix);
  }
  if (isZero(_this__u8e3s4)) {
    return '0';
  }
  if (isNegative(_this__u8e3s4)) {
    if (equalsLong(_this__u8e3s4, get_MIN_VALUE())) {
      var radixLong = fromInt(radix);
      var div = _this__u8e3s4.z1(radixLong);
      var rem = subtract(multiply(div, radixLong), _this__u8e3s4).c2();
      var tmp = toStringImpl(div, radix);
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      return tmp + rem.toString(radix);
    } else {
      return '-' + toStringImpl(negate(_this__u8e3s4), radix);
    }
  }
  var digitsPerTime = radix === 2 ? 31 : radix <= 10 ? 9 : radix <= 21 ? 7 : radix <= 35 ? 6 : 5;
  var radixToPower = fromNumber(Math.pow(radix, digitsPerTime));
  var rem_0 = _this__u8e3s4;
  var result = '';
  while (true) {
    var remDiv = rem_0.z1(radixToPower);
    var intval = subtract(rem_0, multiply(remDiv, radixToPower)).c2();
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    var digits = intval.toString(radix);
    rem_0 = remDiv;
    if (isZero(rem_0)) {
      return digits + result;
    } else {
      while (digits.length < digitsPerTime) {
        digits = '0' + digits;
      }
      result = digits + result;
    }
  }
}
function equalsLong(_this__u8e3s4, other) {
  _init_properties_longJs_kt__elc2w5();
  return _this__u8e3s4.w1_1 === other.w1_1 && _this__u8e3s4.v1_1 === other.v1_1;
}
function hashCode_0(l) {
  _init_properties_longJs_kt__elc2w5();
  return l.v1_1 ^ l.w1_1;
}
function fromInt(value) {
  _init_properties_longJs_kt__elc2w5();
  return new Long(value, value < 0 ? -1 : 0);
}
function isNegative(_this__u8e3s4) {
  _init_properties_longJs_kt__elc2w5();
  return _this__u8e3s4.w1_1 < 0;
}
function isZero(_this__u8e3s4) {
  _init_properties_longJs_kt__elc2w5();
  return _this__u8e3s4.w1_1 === 0 && _this__u8e3s4.v1_1 === 0;
}
function isOdd(_this__u8e3s4) {
  _init_properties_longJs_kt__elc2w5();
  return (_this__u8e3s4.v1_1 & 1) === 1;
}
function negate(_this__u8e3s4) {
  _init_properties_longJs_kt__elc2w5();
  return _this__u8e3s4.a2();
}
function lessThan(_this__u8e3s4, other) {
  _init_properties_longJs_kt__elc2w5();
  return compare(_this__u8e3s4, other) < 0;
}
function fromNumber(value) {
  _init_properties_longJs_kt__elc2w5();
  if (isNaN_0(value)) {
    return get_ZERO();
  } else if (value <= -9.223372036854776E18) {
    return get_MIN_VALUE();
  } else if (value + 1 >= 9.223372036854776E18) {
    return get_MAX_VALUE();
  } else if (value < 0) {
    return negate(fromNumber(-value));
  } else {
    var twoPwr32 = 4.294967296E9;
    // Inline function 'kotlin.js.jsBitwiseOr' call
    var tmp = value % twoPwr32 | 0;
    // Inline function 'kotlin.js.jsBitwiseOr' call
    var tmp$ret$1 = value / twoPwr32 | 0;
    return new Long(tmp, tmp$ret$1);
  }
}
function greaterThan(_this__u8e3s4, other) {
  _init_properties_longJs_kt__elc2w5();
  return compare(_this__u8e3s4, other) > 0;
}
function greaterThanOrEqual(_this__u8e3s4, other) {
  _init_properties_longJs_kt__elc2w5();
  return compare(_this__u8e3s4, other) >= 0;
}
function getLowBitsUnsigned(_this__u8e3s4) {
  _init_properties_longJs_kt__elc2w5();
  return _this__u8e3s4.v1_1 >= 0 ? _this__u8e3s4.v1_1 : 4.294967296E9 + _this__u8e3s4.v1_1;
}
var properties_initialized_longJs_kt_4syf89;
function _init_properties_longJs_kt__elc2w5() {
  if (!properties_initialized_longJs_kt_4syf89) {
    properties_initialized_longJs_kt_4syf89 = true;
    ZERO = fromInt(0);
    ONE = fromInt(1);
    NEG_ONE = fromInt(-1);
    MAX_VALUE = new Long(-1, 2147483647);
    MIN_VALUE = new Long(0, -2147483648);
    TWO_PWR_24_ = fromInt(16777216);
  }
}
function createMetadata(kind, name, defaultConstructor, associatedObjectKey, associatedObjects, suspendArity) {
  var undef = VOID;
  var iid = kind === 'interface' ? generateInterfaceId() : VOID;
  return {kind: kind, simpleName: name, associatedObjectKey: associatedObjectKey, associatedObjects: associatedObjects, suspendArity: suspendArity, $kClass$: undef, defaultConstructor: defaultConstructor, iid: iid};
}
function generateInterfaceId() {
  if (globalInterfaceId === VOID) {
    globalInterfaceId = 0;
  }
  // Inline function 'kotlin.js.unsafeCast' call
  globalInterfaceId = globalInterfaceId + 1 | 0;
  // Inline function 'kotlin.js.unsafeCast' call
  return globalInterfaceId;
}
var globalInterfaceId;
function initMetadataFor(kind, ctor, name, defaultConstructor, parent, interfaces, suspendArity, associatedObjectKey, associatedObjects) {
  if (!(parent == null)) {
    ctor.prototype = Object.create(parent.prototype);
    ctor.prototype.constructor = ctor;
  }
  var metadata = createMetadata(kind, name, defaultConstructor, associatedObjectKey, associatedObjects, suspendArity);
  ctor.$metadata$ = metadata;
  if (!(interfaces == null)) {
    var receiver = !equals(metadata.iid, VOID) ? ctor : ctor.prototype;
    receiver.$imask$ = implement(interfaces);
  }
}
function initMetadataForClass(ctor, name, defaultConstructor, parent, interfaces, suspendArity, associatedObjectKey, associatedObjects) {
  var kind = 'class';
  initMetadataFor(kind, ctor, name, defaultConstructor, parent, interfaces, suspendArity, associatedObjectKey, associatedObjects);
}
function initMetadataForObject(ctor, name, defaultConstructor, parent, interfaces, suspendArity, associatedObjectKey, associatedObjects) {
  var kind = 'object';
  initMetadataFor(kind, ctor, name, defaultConstructor, parent, interfaces, suspendArity, associatedObjectKey, associatedObjects);
}
function initMetadataForInterface(ctor, name, defaultConstructor, parent, interfaces, suspendArity, associatedObjectKey, associatedObjects) {
  var kind = 'interface';
  initMetadataFor(kind, ctor, name, defaultConstructor, parent, interfaces, suspendArity, associatedObjectKey, associatedObjects);
}
function initMetadataForLambda(ctor, parent, interfaces, suspendArity) {
  initMetadataForClass(ctor, 'Lambda', VOID, parent, interfaces, suspendArity, VOID, VOID);
}
function initMetadataForCoroutine(ctor, parent, interfaces, suspendArity) {
  initMetadataForClass(ctor, 'Coroutine', VOID, parent, interfaces, suspendArity, VOID, VOID);
}
function initMetadataForFunctionReference(ctor, parent, interfaces, suspendArity) {
  initMetadataForClass(ctor, 'FunctionReference', VOID, parent, interfaces, suspendArity, VOID, VOID);
}
function initMetadataForCompanion(ctor, parent, interfaces, suspendArity) {
  initMetadataForObject(ctor, 'Companion', VOID, parent, interfaces, suspendArity, VOID, VOID);
}
function numberToInt(a) {
  var tmp;
  if (a instanceof Long) {
    tmp = a.c2();
  } else {
    tmp = doubleToInt(a);
  }
  return tmp;
}
function doubleToInt(a) {
  var tmp;
  if (a > 2147483647) {
    tmp = 2147483647;
  } else if (a < -2147483648) {
    tmp = -2147483648;
  } else {
    // Inline function 'kotlin.js.jsBitwiseOr' call
    tmp = a | 0;
  }
  return tmp;
}
function toShort(a) {
  // Inline function 'kotlin.js.unsafeCast' call
  return a << 16 >> 16;
}
function numberToChar(a) {
  // Inline function 'kotlin.toUShort' call
  var this_0 = numberToInt(a);
  var tmp$ret$0 = _UShort___init__impl__jigrne(toShort(this_0));
  return _Char___init__impl__6a9atx_0(tmp$ret$0);
}
function numberRangeToNumber(start, endInclusive) {
  return new IntRange(start, endInclusive);
}
function isArrayish(o) {
  return isJsArray(o) || isView(o);
}
function isJsArray(obj) {
  // Inline function 'kotlin.js.unsafeCast' call
  return Array.isArray(obj);
}
function isInterface(obj, iface) {
  return isInterfaceImpl(obj, iface.$metadata$.iid);
}
function isInterfaceImpl(obj, iface) {
  // Inline function 'kotlin.js.unsafeCast' call
  var tmp0_elvis_lhs = obj.$imask$;
  var tmp;
  if (tmp0_elvis_lhs == null) {
    return false;
  } else {
    tmp = tmp0_elvis_lhs;
  }
  var mask = tmp;
  return isBitSet(mask, iface);
}
function isArray(obj) {
  var tmp;
  if (isJsArray(obj)) {
    // Inline function 'kotlin.js.asDynamic' call
    tmp = !obj.$type$;
  } else {
    tmp = false;
  }
  return tmp;
}
function isNumber(a) {
  var tmp;
  if (typeof a === 'number') {
    tmp = true;
  } else {
    tmp = a instanceof Long;
  }
  return tmp;
}
function isComparable(value) {
  var type = typeof value;
  return type === 'string' || type === 'boolean' || isNumber(value) || isInterface(value, Comparable);
}
function isCharSequence(value) {
  return typeof value === 'string' || isInterface(value, CharSequence);
}
function calculateErrorInfo(proto) {
  var tmp0_safe_receiver = proto.constructor;
  var metadata = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.$metadata$;
  var tmp2_safe_receiver = metadata == null ? null : metadata.errorInfo;
  if (tmp2_safe_receiver == null)
    null;
  else {
    // Inline function 'kotlin.let' call
    // Inline function 'kotlin.contracts.contract' call
    return tmp2_safe_receiver;
  }
  var result = 0;
  if (hasProp(proto, 'message'))
    result = result | 1;
  if (hasProp(proto, 'cause'))
    result = result | 2;
  if (!(result === 3)) {
    var parentProto = getPrototypeOf(proto);
    if (parentProto != Error.prototype) {
      result = result | calculateErrorInfo(parentProto);
    }
  }
  if (!(metadata == null)) {
    metadata.errorInfo = result;
  }
  return result;
}
function hasProp(proto, propName) {
  return proto.hasOwnProperty(propName);
}
function getPrototypeOf(obj) {
  return Object.getPrototypeOf(obj);
}
function get_VOID() {
  _init_properties_void_kt__3zg9as();
  return VOID;
}
var VOID;
var properties_initialized_void_kt_e4ret2;
function _init_properties_void_kt__3zg9as() {
  if (!properties_initialized_void_kt_e4ret2) {
    properties_initialized_void_kt_e4ret2 = true;
    VOID = void 0;
  }
}
function asList(_this__u8e3s4) {
  // Inline function 'kotlin.js.unsafeCast' call
  // Inline function 'kotlin.js.asDynamic' call
  return new ArrayList(_this__u8e3s4);
}
function sortWith(_this__u8e3s4, comparator) {
  if (_this__u8e3s4.length > 1) {
    sortArrayWith(_this__u8e3s4, comparator);
  }
}
function copyOf(_this__u8e3s4, newSize) {
  // Inline function 'kotlin.require' call
  // Inline function 'kotlin.contracts.contract' call
  if (!(newSize >= 0)) {
    // Inline function 'kotlin.collections.copyOf.<anonymous>' call
    var message = 'Invalid new array size: ' + newSize + '.';
    throw IllegalArgumentException_init_$Create$_0(toString_1(message));
  }
  return fillFrom(_this__u8e3s4, new Int32Array(newSize));
}
function copyOf_0(_this__u8e3s4, newSize) {
  // Inline function 'kotlin.require' call
  // Inline function 'kotlin.contracts.contract' call
  if (!(newSize >= 0)) {
    // Inline function 'kotlin.collections.copyOf.<anonymous>' call
    var message = 'Invalid new array size: ' + newSize + '.';
    throw IllegalArgumentException_init_$Create$_0(toString_1(message));
  }
  return arrayCopyResize(_this__u8e3s4, newSize, null);
}
function isWhitespaceImpl(_this__u8e3s4) {
  // Inline function 'kotlin.code' call
  var ch = Char__toInt_impl_vasixd(_this__u8e3s4);
  return (9 <= ch ? ch <= 13 : false) || (28 <= ch ? ch <= 32 : false) || ch === 160 || (ch > 4096 && (ch === 5760 || (8192 <= ch ? ch <= 8202 : false) || ch === 8232 || ch === 8233 || ch === 8239 || ch === 8287 || ch === 12288));
}
function Comparator() {
}
function isNaN_0(_this__u8e3s4) {
  return !(_this__u8e3s4 === _this__u8e3s4);
}
function takeHighestOneBit(_this__u8e3s4) {
  var tmp;
  if (_this__u8e3s4 === 0) {
    tmp = 0;
  } else {
    // Inline function 'kotlin.countLeadingZeroBits' call
    tmp = 1 << (31 - clz32(_this__u8e3s4) | 0);
  }
  return tmp;
}
function collectionToArray(collection) {
  return collectionToArrayCommonImpl(collection);
}
function setOf(element) {
  return hashSetOf([element]);
}
function listOf(element) {
  return arrayListOf([element]);
}
function mapCapacity(expectedSize) {
  return expectedSize;
}
function checkCountOverflow(count) {
  if (count < 0) {
    throwCountOverflow();
  }
  return count;
}
function sortWith_0(_this__u8e3s4, comparator) {
  collectionsSort(_this__u8e3s4, comparator);
}
function checkIndexOverflow(index) {
  if (index < 0) {
    throwIndexOverflow();
  }
  return index;
}
function copyToArray(collection) {
  var tmp;
  // Inline function 'kotlin.js.asDynamic' call
  if (collection.toArray !== undefined) {
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    tmp = collection.toArray();
  } else {
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    tmp = collectionToArray(collection);
  }
  return tmp;
}
function collectionsSort(list, comparator) {
  if (list.j() <= 1)
    return Unit_instance;
  var array = copyToArray(list);
  sortArrayWith(array, comparator);
  var inductionVariable = 0;
  var last = array.length;
  if (inductionVariable < last)
    do {
      var i = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      list.h2(i, array[i]);
    }
     while (inductionVariable < last);
}
function AbstractMutableCollection$retainAll$lambda($elements) {
  return function (it) {
    return !$elements.f1(it);
  };
}
function AbstractMutableCollection() {
  AbstractCollection.call(this);
}
protoOf(AbstractMutableCollection).p = function (elements) {
  this.i2();
  var modified = false;
  var tmp0_iterator = elements.g();
  while (tmp0_iterator.h()) {
    var element = tmp0_iterator.i();
    if (this.e(element))
      modified = true;
  }
  return modified;
};
protoOf(AbstractMutableCollection).j2 = function (elements) {
  this.i2();
  var tmp = isInterface(this, MutableIterable) ? this : THROW_CCE();
  return removeAll_0(tmp, AbstractMutableCollection$retainAll$lambda(elements));
};
protoOf(AbstractMutableCollection).toJSON = function () {
  return this.toArray();
};
protoOf(AbstractMutableCollection).i2 = function () {
};
function IteratorImpl($outer) {
  this.m2_1 = $outer;
  this.k2_1 = 0;
  this.l2_1 = -1;
}
protoOf(IteratorImpl).h = function () {
  return this.k2_1 < this.m2_1.j();
};
protoOf(IteratorImpl).i = function () {
  if (!this.h())
    throw NoSuchElementException_init_$Create$();
  var tmp = this;
  var tmp1 = this.k2_1;
  this.k2_1 = tmp1 + 1 | 0;
  tmp.l2_1 = tmp1;
  return this.m2_1.k(this.l2_1);
};
protoOf(IteratorImpl).n2 = function () {
  // Inline function 'kotlin.check' call
  // Inline function 'kotlin.contracts.contract' call
  if (!!(this.l2_1 === -1)) {
    // Inline function 'kotlin.collections.IteratorImpl.remove.<anonymous>' call
    var message = 'Call next() or previous() before removing element from the iterator.';
    throw IllegalStateException_init_$Create$_0(toString_1(message));
  }
  this.m2_1.p2(this.l2_1);
  this.k2_1 = this.l2_1;
  this.l2_1 = -1;
};
function AbstractMutableList$retainAll$lambda($elements) {
  return function (it) {
    return !$elements.f1(it);
  };
}
function AbstractMutableList() {
  AbstractMutableCollection.call(this);
  this.o2_1 = 0;
}
protoOf(AbstractMutableList).e = function (element) {
  this.i2();
  this.q2(this.j(), element);
  return true;
};
protoOf(AbstractMutableList).j2 = function (elements) {
  this.i2();
  return removeAll(this, AbstractMutableList$retainAll$lambda(elements));
};
protoOf(AbstractMutableList).g = function () {
  return new IteratorImpl(this);
};
protoOf(AbstractMutableList).f1 = function (element) {
  return this.h1(element) >= 0;
};
protoOf(AbstractMutableList).h1 = function (element) {
  var tmp$ret$1;
  $l$block: {
    // Inline function 'kotlin.collections.indexOfFirst' call
    var index = 0;
    var tmp0_iterator = this.g();
    while (tmp0_iterator.h()) {
      var item = tmp0_iterator.i();
      // Inline function 'kotlin.collections.AbstractMutableList.indexOf.<anonymous>' call
      if (equals(item, element)) {
        tmp$ret$1 = index;
        break $l$block;
      }
      index = index + 1 | 0;
    }
    tmp$ret$1 = -1;
  }
  return tmp$ret$1;
};
protoOf(AbstractMutableList).equals = function (other) {
  if (other === this)
    return true;
  if (!(!(other == null) ? isInterface(other, KtList) : false))
    return false;
  return Companion_instance_5.s2(this, other);
};
protoOf(AbstractMutableList).hashCode = function () {
  return Companion_instance_5.t2(this);
};
function AbstractMutableMap() {
  AbstractMap.call(this);
  this.w2_1 = null;
  this.x2_1 = null;
}
protoOf(AbstractMutableMap).y2 = function () {
  return new HashMapKeysDefault(this);
};
protoOf(AbstractMutableMap).m1 = function () {
  var tmp0_elvis_lhs = this.w2_1;
  var tmp;
  if (tmp0_elvis_lhs == null) {
    // Inline function 'kotlin.also' call
    var this_0 = this.y2();
    // Inline function 'kotlin.contracts.contract' call
    // Inline function 'kotlin.collections.AbstractMutableMap.<get-keys>.<anonymous>' call
    this.w2_1 = this_0;
    tmp = this_0;
  } else {
    tmp = tmp0_elvis_lhs;
  }
  return tmp;
};
protoOf(AbstractMutableMap).i2 = function () {
};
function AbstractMutableSet() {
  AbstractMutableCollection.call(this);
}
protoOf(AbstractMutableSet).equals = function (other) {
  if (other === this)
    return true;
  if (!(!(other == null) ? isInterface(other, KtSet) : false))
    return false;
  return Companion_instance_7.d3(this, other);
};
protoOf(AbstractMutableSet).hashCode = function () {
  return Companion_instance_7.e3(this);
};
function arrayOfUninitializedElements(capacity) {
  // Inline function 'kotlin.require' call
  // Inline function 'kotlin.contracts.contract' call
  if (!(capacity >= 0)) {
    // Inline function 'kotlin.collections.arrayOfUninitializedElements.<anonymous>' call
    var message = 'capacity must be non-negative.';
    throw IllegalArgumentException_init_$Create$_0(toString_1(message));
  }
  // Inline function 'kotlin.js.unsafeCast' call
  // Inline function 'kotlin.arrayOfNulls' call
  // Inline function 'kotlin.js.asDynamic' call
  return fillArrayVal(Array(capacity), null);
}
function resetRange(_this__u8e3s4, fromIndex, toIndex) {
  // Inline function 'kotlin.js.nativeFill' call
  // Inline function 'kotlin.js.asDynamic' call
  _this__u8e3s4.fill(null, fromIndex, toIndex);
}
function copyOfUninitializedElements(_this__u8e3s4, newSize) {
  // Inline function 'kotlin.js.unsafeCast' call
  // Inline function 'kotlin.js.asDynamic' call
  return copyOf_0(_this__u8e3s4, newSize);
}
function resetAt(_this__u8e3s4, index) {
  // Inline function 'kotlin.js.unsafeCast' call
  // Inline function 'kotlin.js.asDynamic' call
  _this__u8e3s4[index] = null;
}
function Companion_2() {
  Companion_instance_2 = this;
  var tmp = this;
  // Inline function 'kotlin.also' call
  var this_0 = ArrayList_init_$Create$_0(0);
  // Inline function 'kotlin.contracts.contract' call
  // Inline function 'kotlin.collections.Companion.Empty.<anonymous>' call
  this_0.o_1 = true;
  tmp.f3_1 = this_0;
}
var Companion_instance_2;
function Companion_getInstance_2() {
  if (Companion_instance_2 == null)
    new Companion_2();
  return Companion_instance_2;
}
function ArrayList_init_$Init$($this) {
  // Inline function 'kotlin.emptyArray' call
  var tmp$ret$0 = [];
  ArrayList.call($this, tmp$ret$0);
  return $this;
}
function ArrayList_init_$Create$() {
  return ArrayList_init_$Init$(objectCreate(protoOf(ArrayList)));
}
function ArrayList_init_$Init$_0(initialCapacity, $this) {
  // Inline function 'kotlin.emptyArray' call
  var tmp$ret$0 = [];
  ArrayList.call($this, tmp$ret$0);
  // Inline function 'kotlin.require' call
  // Inline function 'kotlin.contracts.contract' call
  if (!(initialCapacity >= 0)) {
    // Inline function 'kotlin.collections.ArrayList.<init>.<anonymous>' call
    var message = 'Negative initial capacity: ' + initialCapacity;
    throw IllegalArgumentException_init_$Create$_0(toString_1(message));
  }
  return $this;
}
function ArrayList_init_$Create$_0(initialCapacity) {
  return ArrayList_init_$Init$_0(initialCapacity, objectCreate(protoOf(ArrayList)));
}
function ArrayList_init_$Init$_1(elements, $this) {
  // Inline function 'kotlin.collections.toTypedArray' call
  var tmp$ret$0 = copyToArray(elements);
  ArrayList.call($this, tmp$ret$0);
  return $this;
}
function ArrayList_init_$Create$_1(elements) {
  return ArrayList_init_$Init$_1(elements, objectCreate(protoOf(ArrayList)));
}
function increaseLength($this, amount) {
  var previous = $this.j();
  // Inline function 'kotlin.js.asDynamic' call
  $this.n_1.length = $this.j() + amount | 0;
  return previous;
}
function rangeCheck($this, index) {
  // Inline function 'kotlin.apply' call
  // Inline function 'kotlin.contracts.contract' call
  // Inline function 'kotlin.collections.ArrayList.rangeCheck.<anonymous>' call
  Companion_instance_5.g3(index, $this.j());
  return index;
}
function insertionRangeCheck($this, index) {
  // Inline function 'kotlin.apply' call
  // Inline function 'kotlin.contracts.contract' call
  // Inline function 'kotlin.collections.ArrayList.insertionRangeCheck.<anonymous>' call
  Companion_instance_5.h3(index, $this.j());
  return index;
}
function ArrayList(array) {
  Companion_getInstance_2();
  AbstractMutableList.call(this);
  this.n_1 = array;
  this.o_1 = false;
}
protoOf(ArrayList).j = function () {
  return this.n_1.length;
};
protoOf(ArrayList).k = function (index) {
  var tmp = this.n_1[rangeCheck(this, index)];
  return (tmp == null ? true : !(tmp == null)) ? tmp : THROW_CCE();
};
protoOf(ArrayList).h2 = function (index, element) {
  this.i2();
  rangeCheck(this, index);
  // Inline function 'kotlin.apply' call
  var this_0 = this.n_1[index];
  // Inline function 'kotlin.contracts.contract' call
  // Inline function 'kotlin.collections.ArrayList.set.<anonymous>' call
  this.n_1[index] = element;
  var tmp = this_0;
  return (tmp == null ? true : !(tmp == null)) ? tmp : THROW_CCE();
};
protoOf(ArrayList).e = function (element) {
  this.i2();
  // Inline function 'kotlin.js.asDynamic' call
  this.n_1.push(element);
  this.o2_1 = this.o2_1 + 1 | 0;
  return true;
};
protoOf(ArrayList).q2 = function (index, element) {
  this.i2();
  // Inline function 'kotlin.js.asDynamic' call
  this.n_1.splice(insertionRangeCheck(this, index), 0, element);
  this.o2_1 = this.o2_1 + 1 | 0;
};
protoOf(ArrayList).p = function (elements) {
  this.i2();
  if (elements.l())
    return false;
  var offset = increaseLength(this, elements.j());
  // Inline function 'kotlin.collections.forEachIndexed' call
  var index = 0;
  var tmp0_iterator = elements.g();
  while (tmp0_iterator.h()) {
    var item = tmp0_iterator.i();
    // Inline function 'kotlin.collections.ArrayList.addAll.<anonymous>' call
    var tmp1 = index;
    index = tmp1 + 1 | 0;
    var index_0 = checkIndexOverflow(tmp1);
    this.n_1[offset + index_0 | 0] = item;
  }
  this.o2_1 = this.o2_1 + 1 | 0;
  return true;
};
protoOf(ArrayList).p2 = function (index) {
  this.i2();
  rangeCheck(this, index);
  this.o2_1 = this.o2_1 + 1 | 0;
  var tmp;
  if (index === get_lastIndex_0(this)) {
    // Inline function 'kotlin.js.asDynamic' call
    tmp = this.n_1.pop();
  } else {
    // Inline function 'kotlin.js.asDynamic' call
    tmp = this.n_1.splice(index, 1)[0];
  }
  return tmp;
};
protoOf(ArrayList).h1 = function (element) {
  return indexOf(this.n_1, element);
};
protoOf(ArrayList).toString = function () {
  return arrayToString(this.n_1);
};
protoOf(ArrayList).i3 = function () {
  return [].slice.call(this.n_1);
};
protoOf(ArrayList).toArray = function () {
  return this.i3();
};
protoOf(ArrayList).i2 = function () {
  if (this.o_1)
    throw UnsupportedOperationException_init_$Create$();
};
var _stableSortingIsSupported;
function sortArrayWith(array, comparator) {
  if (getStableSortingIsSupported()) {
    var comparison = sortArrayWith$lambda(comparator);
    // Inline function 'kotlin.js.asDynamic' call
    array.sort(comparison);
  } else {
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    mergeSort(array, 0, get_lastIndex(array), comparator);
  }
}
function getStableSortingIsSupported() {
  var tmp0_safe_receiver = _stableSortingIsSupported;
  if (tmp0_safe_receiver == null)
    null;
  else {
    // Inline function 'kotlin.let' call
    // Inline function 'kotlin.contracts.contract' call
    return tmp0_safe_receiver;
  }
  _stableSortingIsSupported = false;
  // Inline function 'kotlin.js.unsafeCast' call
  var array = [];
  var inductionVariable = 0;
  if (inductionVariable < 600)
    do {
      var index = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      // Inline function 'kotlin.js.asDynamic' call
      array.push(index);
    }
     while (inductionVariable < 600);
  var comparison = getStableSortingIsSupported$lambda;
  // Inline function 'kotlin.js.asDynamic' call
  array.sort(comparison);
  var inductionVariable_0 = 1;
  var last = array.length;
  if (inductionVariable_0 < last)
    do {
      var index_0 = inductionVariable_0;
      inductionVariable_0 = inductionVariable_0 + 1 | 0;
      var a = array[index_0 - 1 | 0];
      var b = array[index_0];
      if ((a & 3) === (b & 3) && a >= b)
        return false;
    }
     while (inductionVariable_0 < last);
  _stableSortingIsSupported = true;
  return true;
}
function mergeSort(array, start, endInclusive, comparator) {
  // Inline function 'kotlin.js.unsafeCast' call
  // Inline function 'kotlin.arrayOfNulls' call
  var size = array.length;
  // Inline function 'kotlin.js.asDynamic' call
  var buffer = fillArrayVal(Array(size), null);
  var result = mergeSort_0(array, buffer, start, endInclusive, comparator);
  if (!(result === array)) {
    var inductionVariable = start;
    if (inductionVariable <= endInclusive)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        array[i] = result[i];
      }
       while (!(i === endInclusive));
  }
}
function mergeSort_0(array, buffer, start, end, comparator) {
  if (start === end) {
    return array;
  }
  var median = (start + end | 0) / 2 | 0;
  var left = mergeSort_0(array, buffer, start, median, comparator);
  var right = mergeSort_0(array, buffer, median + 1 | 0, end, comparator);
  var target = left === buffer ? array : buffer;
  var leftIndex = start;
  var rightIndex = median + 1 | 0;
  var inductionVariable = start;
  if (inductionVariable <= end)
    do {
      var i = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      if (leftIndex <= median && rightIndex <= end) {
        var leftValue = left[leftIndex];
        var rightValue = right[rightIndex];
        if (comparator.compare(leftValue, rightValue) <= 0) {
          target[i] = leftValue;
          leftIndex = leftIndex + 1 | 0;
        } else {
          target[i] = rightValue;
          rightIndex = rightIndex + 1 | 0;
        }
      } else if (leftIndex <= median) {
        target[i] = left[leftIndex];
        leftIndex = leftIndex + 1 | 0;
      } else {
        target[i] = right[rightIndex];
        rightIndex = rightIndex + 1 | 0;
      }
    }
     while (!(i === end));
  return target;
}
function sortArrayWith$lambda($comparator) {
  return function (a, b) {
    return $comparator.compare(a, b);
  };
}
function getStableSortingIsSupported$lambda(a, b) {
  return (a & 3) - (b & 3) | 0;
}
function HashMap_init_$Init$(internalMap, $this) {
  AbstractMutableMap.call($this);
  HashMap.call($this);
  $this.n3_1 = internalMap;
  return $this;
}
function HashMap_init_$Init$_0($this) {
  HashMap_init_$Init$(InternalHashMap_init_$Create$(), $this);
  return $this;
}
function HashMap_init_$Create$() {
  return HashMap_init_$Init$_0(objectCreate(protoOf(HashMap)));
}
function HashMap_init_$Init$_1(initialCapacity, loadFactor, $this) {
  HashMap_init_$Init$(InternalHashMap_init_$Create$_2(initialCapacity, loadFactor), $this);
  return $this;
}
function HashMap_init_$Init$_2(initialCapacity, $this) {
  HashMap_init_$Init$_1(initialCapacity, 1.0, $this);
  return $this;
}
function HashMap_init_$Init$_3(original, $this) {
  HashMap_init_$Init$(InternalHashMap_init_$Create$_1(original), $this);
  return $this;
}
protoOf(HashMap).k1 = function (key) {
  return this.n3_1.p3(key);
};
protoOf(HashMap).y2 = function () {
  return new HashMapKeys(this.n3_1);
};
protoOf(HashMap).n1 = function () {
  var tmp0_elvis_lhs = this.o3_1;
  var tmp;
  if (tmp0_elvis_lhs == null) {
    // Inline function 'kotlin.also' call
    var this_0 = new HashMapEntrySet(this.n3_1);
    // Inline function 'kotlin.contracts.contract' call
    // Inline function 'kotlin.collections.HashMap.<get-entries>.<anonymous>' call
    this.o3_1 = this_0;
    tmp = this_0;
  } else {
    tmp = tmp0_elvis_lhs;
  }
  return tmp;
};
protoOf(HashMap).l1 = function (key) {
  return this.n3_1.l1(key);
};
protoOf(HashMap).z2 = function (key, value) {
  return this.n3_1.z2(key, value);
};
protoOf(HashMap).j = function () {
  return this.n3_1.j();
};
function HashMap() {
  this.o3_1 = null;
}
function HashMapKeys(backing) {
  AbstractMutableSet.call(this);
  this.q3_1 = backing;
}
protoOf(HashMapKeys).j = function () {
  return this.q3_1.j();
};
protoOf(HashMapKeys).l = function () {
  return this.q3_1.j() === 0;
};
protoOf(HashMapKeys).f1 = function (element) {
  return this.q3_1.p3(element);
};
protoOf(HashMapKeys).e = function (element) {
  throw UnsupportedOperationException_init_$Create$();
};
protoOf(HashMapKeys).p = function (elements) {
  throw UnsupportedOperationException_init_$Create$();
};
protoOf(HashMapKeys).g = function () {
  return this.q3_1.r3();
};
protoOf(HashMapKeys).i2 = function () {
  return this.q3_1.s3();
};
function HashMapEntrySet(backing) {
  HashMapEntrySetBase.call(this, backing);
}
protoOf(HashMapEntrySet).g = function () {
  return this.u3_1.v3();
};
function HashMapEntrySetBase(backing) {
  AbstractMutableSet.call(this);
  this.u3_1 = backing;
}
protoOf(HashMapEntrySetBase).j = function () {
  return this.u3_1.j();
};
protoOf(HashMapEntrySetBase).l = function () {
  return this.u3_1.j() === 0;
};
protoOf(HashMapEntrySetBase).w3 = function (element) {
  return this.u3_1.y3(element);
};
protoOf(HashMapEntrySetBase).f1 = function (element) {
  if (!(!(element == null) ? isInterface(element, Entry) : false))
    return false;
  return this.w3((!(element == null) ? isInterface(element, Entry) : false) ? element : THROW_CCE());
};
protoOf(HashMapEntrySetBase).x3 = function (element) {
  throw UnsupportedOperationException_init_$Create$();
};
protoOf(HashMapEntrySetBase).e = function (element) {
  return this.x3((!(element == null) ? isInterface(element, Entry) : false) ? element : THROW_CCE());
};
protoOf(HashMapEntrySetBase).p = function (elements) {
  throw UnsupportedOperationException_init_$Create$();
};
protoOf(HashMapEntrySetBase).g1 = function (elements) {
  return this.u3_1.z3(elements);
};
protoOf(HashMapEntrySetBase).i2 = function () {
  return this.u3_1.s3();
};
function HashMapKeysDefault$iterator$1($entryIterator) {
  this.a4_1 = $entryIterator;
}
protoOf(HashMapKeysDefault$iterator$1).h = function () {
  return this.a4_1.h();
};
protoOf(HashMapKeysDefault$iterator$1).i = function () {
  return this.a4_1.i().i1();
};
protoOf(HashMapKeysDefault$iterator$1).n2 = function () {
  return this.a4_1.n2();
};
function HashMapKeysDefault(backingMap) {
  AbstractMutableSet.call(this);
  this.b4_1 = backingMap;
}
protoOf(HashMapKeysDefault).c4 = function (element) {
  throw UnsupportedOperationException_init_$Create$_0('Add is not supported on keys');
};
protoOf(HashMapKeysDefault).e = function (element) {
  return this.c4((element == null ? true : !(element == null)) ? element : THROW_CCE());
};
protoOf(HashMapKeysDefault).p3 = function (element) {
  return this.b4_1.k1(element);
};
protoOf(HashMapKeysDefault).f1 = function (element) {
  if (!(element == null ? true : !(element == null)))
    return false;
  return this.p3((element == null ? true : !(element == null)) ? element : THROW_CCE());
};
protoOf(HashMapKeysDefault).g = function () {
  var entryIterator = this.b4_1.n1().g();
  return new HashMapKeysDefault$iterator$1(entryIterator);
};
protoOf(HashMapKeysDefault).j = function () {
  return this.b4_1.j();
};
protoOf(HashMapKeysDefault).i2 = function () {
  return this.b4_1.i2();
};
function HashSet_init_$Init$(map, $this) {
  AbstractMutableSet.call($this);
  HashSet.call($this);
  $this.d4_1 = map;
  return $this;
}
function HashSet_init_$Init$_0($this) {
  HashSet_init_$Init$(InternalHashMap_init_$Create$(), $this);
  return $this;
}
function HashSet_init_$Create$() {
  return HashSet_init_$Init$_0(objectCreate(protoOf(HashSet)));
}
function HashSet_init_$Init$_1(elements, $this) {
  HashSet_init_$Init$(InternalHashMap_init_$Create$_0(elements.j()), $this);
  var tmp0_iterator = elements.g();
  while (tmp0_iterator.h()) {
    var element = tmp0_iterator.i();
    $this.d4_1.z2(element, true);
  }
  return $this;
}
function HashSet_init_$Init$_2(initialCapacity, loadFactor, $this) {
  HashSet_init_$Init$(InternalHashMap_init_$Create$_2(initialCapacity, loadFactor), $this);
  return $this;
}
function HashSet_init_$Init$_3(initialCapacity, $this) {
  HashSet_init_$Init$_2(initialCapacity, 1.0, $this);
  return $this;
}
function HashSet_init_$Create$_0(initialCapacity) {
  return HashSet_init_$Init$_3(initialCapacity, objectCreate(protoOf(HashSet)));
}
protoOf(HashSet).e = function (element) {
  return this.d4_1.z2(element, true) == null;
};
protoOf(HashSet).f1 = function (element) {
  return this.d4_1.p3(element);
};
protoOf(HashSet).l = function () {
  return this.d4_1.j() === 0;
};
protoOf(HashSet).g = function () {
  return this.d4_1.r3();
};
protoOf(HashSet).j = function () {
  return this.d4_1.j();
};
function HashSet() {
}
function computeHashSize($this, capacity) {
  return takeHighestOneBit(imul_0(coerceAtLeast(capacity, 1), 3));
}
function computeShift($this, hashSize) {
  // Inline function 'kotlin.countLeadingZeroBits' call
  return clz32(hashSize) + 1 | 0;
}
function InternalHashMap_init_$Init$($this) {
  InternalHashMap_init_$Init$_0(8, $this);
  return $this;
}
function InternalHashMap_init_$Create$() {
  return InternalHashMap_init_$Init$(objectCreate(protoOf(InternalHashMap)));
}
function InternalHashMap_init_$Init$_0(initialCapacity, $this) {
  InternalHashMap.call($this, arrayOfUninitializedElements(initialCapacity), null, new Int32Array(initialCapacity), new Int32Array(computeHashSize(Companion_instance_3, initialCapacity)), 2, 0);
  return $this;
}
function InternalHashMap_init_$Create$_0(initialCapacity) {
  return InternalHashMap_init_$Init$_0(initialCapacity, objectCreate(protoOf(InternalHashMap)));
}
function InternalHashMap_init_$Init$_1(original, $this) {
  InternalHashMap_init_$Init$_0(original.j(), $this);
  $this.o4(original);
  return $this;
}
function InternalHashMap_init_$Create$_1(original) {
  return InternalHashMap_init_$Init$_1(original, objectCreate(protoOf(InternalHashMap)));
}
function InternalHashMap_init_$Init$_2(initialCapacity, loadFactor, $this) {
  InternalHashMap_init_$Init$_0(initialCapacity, $this);
  // Inline function 'kotlin.require' call
  // Inline function 'kotlin.contracts.contract' call
  if (!(loadFactor > 0)) {
    // Inline function 'kotlin.collections.InternalHashMap.<init>.<anonymous>' call
    var message = 'Non-positive load factor: ' + loadFactor;
    throw IllegalArgumentException_init_$Create$_0(toString_1(message));
  }
  return $this;
}
function InternalHashMap_init_$Create$_2(initialCapacity, loadFactor) {
  return InternalHashMap_init_$Init$_2(initialCapacity, loadFactor, objectCreate(protoOf(InternalHashMap)));
}
function _get_capacity__a9k9f3($this) {
  return $this.e4_1.length;
}
function _get_hashSize__tftcho($this) {
  return $this.h4_1.length;
}
function registerModification($this) {
  $this.l4_1 = $this.l4_1 + 1 | 0;
}
function ensureExtraCapacity($this, n) {
  if (shouldCompact($this, n)) {
    compact($this, true);
  } else {
    ensureCapacity($this, $this.j4_1 + n | 0);
  }
}
function shouldCompact($this, extraCapacity) {
  var spareCapacity = _get_capacity__a9k9f3($this) - $this.j4_1 | 0;
  var gaps = $this.j4_1 - $this.j() | 0;
  return spareCapacity < extraCapacity && (gaps + spareCapacity | 0) >= extraCapacity && gaps >= (_get_capacity__a9k9f3($this) / 4 | 0);
}
function ensureCapacity($this, minCapacity) {
  if (minCapacity < 0)
    throw RuntimeException_init_$Create$_0('too many elements');
  if (minCapacity > _get_capacity__a9k9f3($this)) {
    var newSize = Companion_instance_5.p4(_get_capacity__a9k9f3($this), minCapacity);
    $this.e4_1 = copyOfUninitializedElements($this.e4_1, newSize);
    var tmp = $this;
    var tmp0_safe_receiver = $this.f4_1;
    tmp.f4_1 = tmp0_safe_receiver == null ? null : copyOfUninitializedElements(tmp0_safe_receiver, newSize);
    $this.g4_1 = copyOf($this.g4_1, newSize);
    var newHashSize = computeHashSize(Companion_instance_3, newSize);
    if (newHashSize > _get_hashSize__tftcho($this)) {
      rehash($this, newHashSize);
    }
  }
}
function allocateValuesArray($this) {
  var curValuesArray = $this.f4_1;
  if (!(curValuesArray == null))
    return curValuesArray;
  var newValuesArray = arrayOfUninitializedElements(_get_capacity__a9k9f3($this));
  $this.f4_1 = newValuesArray;
  return newValuesArray;
}
function hash($this, key) {
  return key == null ? 0 : imul_0(hashCode(key), -1640531527) >>> $this.k4_1 | 0;
}
function compact($this, updateHashArray) {
  var i = 0;
  var j = 0;
  var valuesArray = $this.f4_1;
  while (i < $this.j4_1) {
    var hash = $this.g4_1[i];
    if (hash >= 0) {
      $this.e4_1[j] = $this.e4_1[i];
      if (!(valuesArray == null)) {
        valuesArray[j] = valuesArray[i];
      }
      if (updateHashArray) {
        $this.g4_1[j] = hash;
        $this.h4_1[hash] = j + 1 | 0;
      }
      j = j + 1 | 0;
    }
    i = i + 1 | 0;
  }
  resetRange($this.e4_1, j, $this.j4_1);
  if (valuesArray == null)
    null;
  else {
    resetRange(valuesArray, j, $this.j4_1);
  }
  $this.j4_1 = j;
}
function rehash($this, newHashSize) {
  registerModification($this);
  if ($this.j4_1 > $this.m4_1) {
    compact($this, false);
  }
  $this.h4_1 = new Int32Array(newHashSize);
  $this.k4_1 = computeShift(Companion_instance_3, newHashSize);
  var i = 0;
  while (i < $this.j4_1) {
    var tmp0 = i;
    i = tmp0 + 1 | 0;
    if (!putRehash($this, tmp0)) {
      throw IllegalStateException_init_$Create$_0('This cannot happen with fixed magic multiplier and grow-only hash array. Have object hashCodes changed?');
    }
  }
}
function putRehash($this, i) {
  var hash_0 = hash($this, $this.e4_1[i]);
  var probesLeft = $this.i4_1;
  while (true) {
    var index = $this.h4_1[hash_0];
    if (index === 0) {
      $this.h4_1[hash_0] = i + 1 | 0;
      $this.g4_1[i] = hash_0;
      return true;
    }
    probesLeft = probesLeft - 1 | 0;
    if (probesLeft < 0)
      return false;
    var tmp0 = hash_0;
    hash_0 = tmp0 - 1 | 0;
    if (tmp0 === 0)
      hash_0 = _get_hashSize__tftcho($this) - 1 | 0;
  }
}
function findKey($this, key) {
  var hash_0 = hash($this, key);
  var probesLeft = $this.i4_1;
  while (true) {
    var index = $this.h4_1[hash_0];
    if (index === 0)
      return -1;
    if (index > 0 && equals($this.e4_1[index - 1 | 0], key))
      return index - 1 | 0;
    probesLeft = probesLeft - 1 | 0;
    if (probesLeft < 0)
      return -1;
    var tmp0 = hash_0;
    hash_0 = tmp0 - 1 | 0;
    if (tmp0 === 0)
      hash_0 = _get_hashSize__tftcho($this) - 1 | 0;
  }
}
function addKey($this, key) {
  $this.s3();
  retry: while (true) {
    var hash_0 = hash($this, key);
    var tentativeMaxProbeDistance = coerceAtMost(imul_0($this.i4_1, 2), _get_hashSize__tftcho($this) / 2 | 0);
    var probeDistance = 0;
    while (true) {
      var index = $this.h4_1[hash_0];
      if (index <= 0) {
        if ($this.j4_1 >= _get_capacity__a9k9f3($this)) {
          ensureExtraCapacity($this, 1);
          continue retry;
        }
        var tmp1 = $this.j4_1;
        $this.j4_1 = tmp1 + 1 | 0;
        var putIndex = tmp1;
        $this.e4_1[putIndex] = key;
        $this.g4_1[putIndex] = hash_0;
        $this.h4_1[hash_0] = putIndex + 1 | 0;
        $this.m4_1 = $this.m4_1 + 1 | 0;
        registerModification($this);
        if (probeDistance > $this.i4_1)
          $this.i4_1 = probeDistance;
        return putIndex;
      }
      if (equals($this.e4_1[index - 1 | 0], key)) {
        return -index | 0;
      }
      probeDistance = probeDistance + 1 | 0;
      if (probeDistance > tentativeMaxProbeDistance) {
        rehash($this, imul_0(_get_hashSize__tftcho($this), 2));
        continue retry;
      }
      var tmp4 = hash_0;
      hash_0 = tmp4 - 1 | 0;
      if (tmp4 === 0)
        hash_0 = _get_hashSize__tftcho($this) - 1 | 0;
    }
  }
}
function removeEntryAt($this, index) {
  resetAt($this.e4_1, index);
  var tmp0_safe_receiver = $this.f4_1;
  if (tmp0_safe_receiver == null)
    null;
  else {
    resetAt(tmp0_safe_receiver, index);
  }
  removeHashAt($this, $this.g4_1[index]);
  $this.g4_1[index] = -1;
  $this.m4_1 = $this.m4_1 - 1 | 0;
  registerModification($this);
}
function removeHashAt($this, removedHash) {
  var hash_0 = removedHash;
  var hole = removedHash;
  var probeDistance = 0;
  var patchAttemptsLeft = coerceAtMost(imul_0($this.i4_1, 2), _get_hashSize__tftcho($this) / 2 | 0);
  while (true) {
    var tmp0 = hash_0;
    hash_0 = tmp0 - 1 | 0;
    if (tmp0 === 0)
      hash_0 = _get_hashSize__tftcho($this) - 1 | 0;
    probeDistance = probeDistance + 1 | 0;
    if (probeDistance > $this.i4_1) {
      $this.h4_1[hole] = 0;
      return Unit_instance;
    }
    var index = $this.h4_1[hash_0];
    if (index === 0) {
      $this.h4_1[hole] = 0;
      return Unit_instance;
    }
    if (index < 0) {
      $this.h4_1[hole] = -1;
      hole = hash_0;
      probeDistance = 0;
    } else {
      var otherHash = hash($this, $this.e4_1[index - 1 | 0]);
      if (((otherHash - hash_0 | 0) & (_get_hashSize__tftcho($this) - 1 | 0)) >= probeDistance) {
        $this.h4_1[hole] = index;
        $this.g4_1[index - 1 | 0] = hole;
        hole = hash_0;
        probeDistance = 0;
      }
    }
    patchAttemptsLeft = patchAttemptsLeft - 1 | 0;
    if (patchAttemptsLeft < 0) {
      $this.h4_1[hole] = -1;
      return Unit_instance;
    }
  }
}
function contentEquals($this, other) {
  return $this.m4_1 === other.j() && $this.z3(other.n1());
}
function putEntry($this, entry) {
  var index = addKey($this, entry.i1());
  var valuesArray = allocateValuesArray($this);
  if (index >= 0) {
    valuesArray[index] = entry.j1();
    return true;
  }
  var oldValue = valuesArray[(-index | 0) - 1 | 0];
  if (!equals(entry.j1(), oldValue)) {
    valuesArray[(-index | 0) - 1 | 0] = entry.j1();
    return true;
  }
  return false;
}
function putAllEntries($this, from) {
  if (from.l())
    return false;
  ensureExtraCapacity($this, from.j());
  var it = from.g();
  var updated = false;
  while (it.h()) {
    if (putEntry($this, it.i()))
      updated = true;
  }
  return updated;
}
function Companion_3() {
  this.q4_1 = -1640531527;
  this.r4_1 = 8;
  this.s4_1 = 2;
  this.t4_1 = -1;
}
var Companion_instance_3;
function Companion_getInstance_3() {
  return Companion_instance_3;
}
function Itr(map) {
  this.u4_1 = map;
  this.v4_1 = 0;
  this.w4_1 = -1;
  this.x4_1 = this.u4_1.l4_1;
  this.y4();
}
protoOf(Itr).y4 = function () {
  while (this.v4_1 < this.u4_1.j4_1 && this.u4_1.g4_1[this.v4_1] < 0) {
    this.v4_1 = this.v4_1 + 1 | 0;
  }
};
protoOf(Itr).h = function () {
  return this.v4_1 < this.u4_1.j4_1;
};
protoOf(Itr).n2 = function () {
  this.z4();
  // Inline function 'kotlin.check' call
  // Inline function 'kotlin.contracts.contract' call
  if (!!(this.w4_1 === -1)) {
    // Inline function 'kotlin.collections.Itr.remove.<anonymous>' call
    var message = 'Call next() before removing element from the iterator.';
    throw IllegalStateException_init_$Create$_0(toString_1(message));
  }
  this.u4_1.s3();
  removeEntryAt(this.u4_1, this.w4_1);
  this.w4_1 = -1;
  this.x4_1 = this.u4_1.l4_1;
};
protoOf(Itr).z4 = function () {
  if (!(this.u4_1.l4_1 === this.x4_1))
    throw ConcurrentModificationException_init_$Create$();
};
function KeysItr(map) {
  Itr.call(this, map);
}
protoOf(KeysItr).i = function () {
  this.z4();
  if (this.v4_1 >= this.u4_1.j4_1)
    throw NoSuchElementException_init_$Create$();
  var tmp = this;
  var tmp1 = this.v4_1;
  this.v4_1 = tmp1 + 1 | 0;
  tmp.w4_1 = tmp1;
  var result = this.u4_1.e4_1[this.w4_1];
  this.y4();
  return result;
};
function EntriesItr(map) {
  Itr.call(this, map);
}
protoOf(EntriesItr).i = function () {
  this.z4();
  if (this.v4_1 >= this.u4_1.j4_1)
    throw NoSuchElementException_init_$Create$();
  var tmp = this;
  var tmp1 = this.v4_1;
  this.v4_1 = tmp1 + 1 | 0;
  tmp.w4_1 = tmp1;
  var result = new EntryRef(this.u4_1, this.w4_1);
  this.y4();
  return result;
};
protoOf(EntriesItr).i5 = function () {
  if (this.v4_1 >= this.u4_1.j4_1)
    throw NoSuchElementException_init_$Create$();
  var tmp = this;
  var tmp1 = this.v4_1;
  this.v4_1 = tmp1 + 1 | 0;
  tmp.w4_1 = tmp1;
  // Inline function 'kotlin.hashCode' call
  var tmp0_safe_receiver = this.u4_1.e4_1[this.w4_1];
  var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : hashCode(tmp0_safe_receiver);
  var tmp_0 = tmp1_elvis_lhs == null ? 0 : tmp1_elvis_lhs;
  // Inline function 'kotlin.hashCode' call
  var tmp0_safe_receiver_0 = ensureNotNull(this.u4_1.f4_1)[this.w4_1];
  var tmp1_elvis_lhs_0 = tmp0_safe_receiver_0 == null ? null : hashCode(tmp0_safe_receiver_0);
  var result = tmp_0 ^ (tmp1_elvis_lhs_0 == null ? 0 : tmp1_elvis_lhs_0);
  this.y4();
  return result;
};
protoOf(EntriesItr).j5 = function (sb) {
  if (this.v4_1 >= this.u4_1.j4_1)
    throw NoSuchElementException_init_$Create$();
  var tmp = this;
  var tmp1 = this.v4_1;
  this.v4_1 = tmp1 + 1 | 0;
  tmp.w4_1 = tmp1;
  var key = this.u4_1.e4_1[this.w4_1];
  if (equals(key, this.u4_1)) {
    sb.m5('(this Map)');
  } else {
    sb.l5(key);
  }
  sb.n5(_Char___init__impl__6a9atx(61));
  var value = ensureNotNull(this.u4_1.f4_1)[this.w4_1];
  if (equals(value, this.u4_1)) {
    sb.m5('(this Map)');
  } else {
    sb.l5(value);
  }
  this.y4();
};
function EntryRef(map, index) {
  this.o5_1 = map;
  this.p5_1 = index;
}
protoOf(EntryRef).i1 = function () {
  return this.o5_1.e4_1[this.p5_1];
};
protoOf(EntryRef).j1 = function () {
  return ensureNotNull(this.o5_1.f4_1)[this.p5_1];
};
protoOf(EntryRef).equals = function (other) {
  var tmp;
  var tmp_0;
  if (!(other == null) ? isInterface(other, Entry) : false) {
    tmp_0 = equals(other.i1(), this.i1());
  } else {
    tmp_0 = false;
  }
  if (tmp_0) {
    tmp = equals(other.j1(), this.j1());
  } else {
    tmp = false;
  }
  return tmp;
};
protoOf(EntryRef).hashCode = function () {
  // Inline function 'kotlin.hashCode' call
  var tmp0_safe_receiver = this.i1();
  var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : hashCode(tmp0_safe_receiver);
  var tmp = tmp1_elvis_lhs == null ? 0 : tmp1_elvis_lhs;
  // Inline function 'kotlin.hashCode' call
  var tmp0_safe_receiver_0 = this.j1();
  var tmp1_elvis_lhs_0 = tmp0_safe_receiver_0 == null ? null : hashCode(tmp0_safe_receiver_0);
  return tmp ^ (tmp1_elvis_lhs_0 == null ? 0 : tmp1_elvis_lhs_0);
};
protoOf(EntryRef).toString = function () {
  return toString_0(this.i1()) + '=' + toString_0(this.j1());
};
function InternalHashMap(keysArray, valuesArray, presenceArray, hashArray, maxProbeDistance, length) {
  this.e4_1 = keysArray;
  this.f4_1 = valuesArray;
  this.g4_1 = presenceArray;
  this.h4_1 = hashArray;
  this.i4_1 = maxProbeDistance;
  this.j4_1 = length;
  this.k4_1 = computeShift(Companion_instance_3, _get_hashSize__tftcho(this));
  this.l4_1 = 0;
  this.m4_1 = 0;
  this.n4_1 = false;
}
protoOf(InternalHashMap).j = function () {
  return this.m4_1;
};
protoOf(InternalHashMap).q5 = function () {
  this.s3();
  this.n4_1 = true;
};
protoOf(InternalHashMap).l1 = function (key) {
  var index = findKey(this, key);
  if (index < 0)
    return null;
  return ensureNotNull(this.f4_1)[index];
};
protoOf(InternalHashMap).p3 = function (key) {
  return findKey(this, key) >= 0;
};
protoOf(InternalHashMap).z2 = function (key, value) {
  var index = addKey(this, key);
  var valuesArray = allocateValuesArray(this);
  if (index < 0) {
    var oldValue = valuesArray[(-index | 0) - 1 | 0];
    valuesArray[(-index | 0) - 1 | 0] = value;
    return oldValue;
  } else {
    valuesArray[index] = value;
    return null;
  }
};
protoOf(InternalHashMap).o4 = function (from) {
  this.s3();
  putAllEntries(this, from.n1());
};
protoOf(InternalHashMap).equals = function (other) {
  var tmp;
  if (other === this) {
    tmp = true;
  } else {
    var tmp_0;
    if (!(other == null) ? isInterface(other, KtMap) : false) {
      tmp_0 = contentEquals(this, other);
    } else {
      tmp_0 = false;
    }
    tmp = tmp_0;
  }
  return tmp;
};
protoOf(InternalHashMap).hashCode = function () {
  var result = 0;
  var it = this.v3();
  while (it.h()) {
    result = result + it.i5() | 0;
  }
  return result;
};
protoOf(InternalHashMap).toString = function () {
  var sb = StringBuilder_init_$Create$(2 + imul_0(this.m4_1, 3) | 0);
  sb.m5('{');
  var i = 0;
  var it = this.v3();
  while (it.h()) {
    if (i > 0) {
      sb.m5(', ');
    }
    it.j5(sb);
    i = i + 1 | 0;
  }
  sb.m5('}');
  return sb.toString();
};
protoOf(InternalHashMap).s3 = function () {
  if (this.n4_1)
    throw UnsupportedOperationException_init_$Create$();
};
protoOf(InternalHashMap).y3 = function (entry) {
  var index = findKey(this, entry.i1());
  if (index < 0)
    return false;
  return equals(ensureNotNull(this.f4_1)[index], entry.j1());
};
protoOf(InternalHashMap).r5 = function (entry) {
  return this.y3(isInterface(entry, Entry) ? entry : THROW_CCE());
};
protoOf(InternalHashMap).r3 = function () {
  return new KeysItr(this);
};
protoOf(InternalHashMap).v3 = function () {
  return new EntriesItr(this);
};
function InternalMap() {
}
function LinkedHashMap_init_$Init$($this) {
  HashMap_init_$Init$_0($this);
  LinkedHashMap.call($this);
  return $this;
}
function LinkedHashMap_init_$Create$() {
  return LinkedHashMap_init_$Init$(objectCreate(protoOf(LinkedHashMap)));
}
function LinkedHashMap_init_$Init$_0(initialCapacity, $this) {
  HashMap_init_$Init$_2(initialCapacity, $this);
  LinkedHashMap.call($this);
  return $this;
}
function LinkedHashMap_init_$Create$_0(initialCapacity) {
  return LinkedHashMap_init_$Init$_0(initialCapacity, objectCreate(protoOf(LinkedHashMap)));
}
function LinkedHashMap_init_$Init$_1(original, $this) {
  HashMap_init_$Init$_3(original, $this);
  LinkedHashMap.call($this);
  return $this;
}
function LinkedHashMap_init_$Create$_1(original) {
  return LinkedHashMap_init_$Init$_1(original, objectCreate(protoOf(LinkedHashMap)));
}
function LinkedHashMap_init_$Init$_2(internalMap, $this) {
  HashMap_init_$Init$(internalMap, $this);
  LinkedHashMap.call($this);
  return $this;
}
function LinkedHashMap_init_$Create$_2(internalMap) {
  return LinkedHashMap_init_$Init$_2(internalMap, objectCreate(protoOf(LinkedHashMap)));
}
function EmptyHolder() {
  EmptyHolder_instance = this;
  var tmp = this;
  // Inline function 'kotlin.also' call
  var this_0 = InternalHashMap_init_$Create$_0(0);
  // Inline function 'kotlin.contracts.contract' call
  // Inline function 'kotlin.collections.EmptyHolder.value.<anonymous>' call
  this_0.q5();
  tmp.s5_1 = LinkedHashMap_init_$Create$_2(this_0);
}
var EmptyHolder_instance;
function EmptyHolder_getInstance() {
  if (EmptyHolder_instance == null)
    new EmptyHolder();
  return EmptyHolder_instance;
}
protoOf(LinkedHashMap).z5 = function () {
  this.n3_1.q5();
  var tmp;
  if (this.j() > 0) {
    tmp = this;
  } else {
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    tmp = EmptyHolder_getInstance().s5_1;
  }
  return tmp;
};
protoOf(LinkedHashMap).i2 = function () {
  return this.n3_1.s3();
};
function LinkedHashMap() {
}
function LinkedHashSet_init_$Init$($this) {
  HashSet_init_$Init$_0($this);
  LinkedHashSet.call($this);
  return $this;
}
function LinkedHashSet_init_$Create$() {
  return LinkedHashSet_init_$Init$(objectCreate(protoOf(LinkedHashSet)));
}
function LinkedHashSet_init_$Init$_0(elements, $this) {
  HashSet_init_$Init$_1(elements, $this);
  LinkedHashSet.call($this);
  return $this;
}
function LinkedHashSet_init_$Create$_0(elements) {
  return LinkedHashSet_init_$Init$_0(elements, objectCreate(protoOf(LinkedHashSet)));
}
function LinkedHashSet_init_$Init$_1(initialCapacity, loadFactor, $this) {
  HashSet_init_$Init$_2(initialCapacity, loadFactor, $this);
  LinkedHashSet.call($this);
  return $this;
}
function LinkedHashSet_init_$Init$_2(initialCapacity, $this) {
  LinkedHashSet_init_$Init$_1(initialCapacity, 1.0, $this);
  return $this;
}
function LinkedHashSet_init_$Create$_1(initialCapacity) {
  return LinkedHashSet_init_$Init$_2(initialCapacity, objectCreate(protoOf(LinkedHashSet)));
}
protoOf(LinkedHashSet).i2 = function () {
  return this.d4_1.s3();
};
function LinkedHashSet() {
}
function RandomAccess() {
}
function Exception_init_$Init$($this) {
  extendThrowable($this);
  Exception.call($this);
  return $this;
}
function Exception_init_$Create$() {
  var tmp = Exception_init_$Init$(objectCreate(protoOf(Exception)));
  captureStack(tmp, Exception_init_$Create$);
  return tmp;
}
function Exception_init_$Init$_0(message, $this) {
  extendThrowable($this, message);
  Exception.call($this);
  return $this;
}
function Exception_init_$Create$_0(message) {
  var tmp = Exception_init_$Init$_0(message, objectCreate(protoOf(Exception)));
  captureStack(tmp, Exception_init_$Create$_0);
  return tmp;
}
function Exception() {
  captureStack(this, Exception);
}
function IllegalArgumentException_init_$Init$($this) {
  RuntimeException_init_$Init$($this);
  IllegalArgumentException.call($this);
  return $this;
}
function IllegalArgumentException_init_$Create$() {
  var tmp = IllegalArgumentException_init_$Init$(objectCreate(protoOf(IllegalArgumentException)));
  captureStack(tmp, IllegalArgumentException_init_$Create$);
  return tmp;
}
function IllegalArgumentException_init_$Init$_0(message, $this) {
  RuntimeException_init_$Init$_0(message, $this);
  IllegalArgumentException.call($this);
  return $this;
}
function IllegalArgumentException_init_$Create$_0(message) {
  var tmp = IllegalArgumentException_init_$Init$_0(message, objectCreate(protoOf(IllegalArgumentException)));
  captureStack(tmp, IllegalArgumentException_init_$Create$_0);
  return tmp;
}
function IllegalArgumentException() {
  captureStack(this, IllegalArgumentException);
}
function IndexOutOfBoundsException_init_$Init$($this) {
  RuntimeException_init_$Init$($this);
  IndexOutOfBoundsException.call($this);
  return $this;
}
function IndexOutOfBoundsException_init_$Create$() {
  var tmp = IndexOutOfBoundsException_init_$Init$(objectCreate(protoOf(IndexOutOfBoundsException)));
  captureStack(tmp, IndexOutOfBoundsException_init_$Create$);
  return tmp;
}
function IndexOutOfBoundsException_init_$Init$_0(message, $this) {
  RuntimeException_init_$Init$_0(message, $this);
  IndexOutOfBoundsException.call($this);
  return $this;
}
function IndexOutOfBoundsException_init_$Create$_0(message) {
  var tmp = IndexOutOfBoundsException_init_$Init$_0(message, objectCreate(protoOf(IndexOutOfBoundsException)));
  captureStack(tmp, IndexOutOfBoundsException_init_$Create$_0);
  return tmp;
}
function IndexOutOfBoundsException() {
  captureStack(this, IndexOutOfBoundsException);
}
function IllegalStateException_init_$Init$($this) {
  RuntimeException_init_$Init$($this);
  IllegalStateException.call($this);
  return $this;
}
function IllegalStateException_init_$Create$() {
  var tmp = IllegalStateException_init_$Init$(objectCreate(protoOf(IllegalStateException)));
  captureStack(tmp, IllegalStateException_init_$Create$);
  return tmp;
}
function IllegalStateException_init_$Init$_0(message, $this) {
  RuntimeException_init_$Init$_0(message, $this);
  IllegalStateException.call($this);
  return $this;
}
function IllegalStateException_init_$Create$_0(message) {
  var tmp = IllegalStateException_init_$Init$_0(message, objectCreate(protoOf(IllegalStateException)));
  captureStack(tmp, IllegalStateException_init_$Create$_0);
  return tmp;
}
function IllegalStateException() {
  captureStack(this, IllegalStateException);
}
function UnsupportedOperationException_init_$Init$($this) {
  RuntimeException_init_$Init$($this);
  UnsupportedOperationException.call($this);
  return $this;
}
function UnsupportedOperationException_init_$Create$() {
  var tmp = UnsupportedOperationException_init_$Init$(objectCreate(protoOf(UnsupportedOperationException)));
  captureStack(tmp, UnsupportedOperationException_init_$Create$);
  return tmp;
}
function UnsupportedOperationException_init_$Init$_0(message, $this) {
  RuntimeException_init_$Init$_0(message, $this);
  UnsupportedOperationException.call($this);
  return $this;
}
function UnsupportedOperationException_init_$Create$_0(message) {
  var tmp = UnsupportedOperationException_init_$Init$_0(message, objectCreate(protoOf(UnsupportedOperationException)));
  captureStack(tmp, UnsupportedOperationException_init_$Create$_0);
  return tmp;
}
function UnsupportedOperationException() {
  captureStack(this, UnsupportedOperationException);
}
function RuntimeException_init_$Init$($this) {
  Exception_init_$Init$($this);
  RuntimeException.call($this);
  return $this;
}
function RuntimeException_init_$Create$() {
  var tmp = RuntimeException_init_$Init$(objectCreate(protoOf(RuntimeException)));
  captureStack(tmp, RuntimeException_init_$Create$);
  return tmp;
}
function RuntimeException_init_$Init$_0(message, $this) {
  Exception_init_$Init$_0(message, $this);
  RuntimeException.call($this);
  return $this;
}
function RuntimeException_init_$Create$_0(message) {
  var tmp = RuntimeException_init_$Init$_0(message, objectCreate(protoOf(RuntimeException)));
  captureStack(tmp, RuntimeException_init_$Create$_0);
  return tmp;
}
function RuntimeException() {
  captureStack(this, RuntimeException);
}
function NoSuchElementException_init_$Init$($this) {
  RuntimeException_init_$Init$($this);
  NoSuchElementException.call($this);
  return $this;
}
function NoSuchElementException_init_$Create$() {
  var tmp = NoSuchElementException_init_$Init$(objectCreate(protoOf(NoSuchElementException)));
  captureStack(tmp, NoSuchElementException_init_$Create$);
  return tmp;
}
function NoSuchElementException_init_$Init$_0(message, $this) {
  RuntimeException_init_$Init$_0(message, $this);
  NoSuchElementException.call($this);
  return $this;
}
function NoSuchElementException_init_$Create$_0(message) {
  var tmp = NoSuchElementException_init_$Init$_0(message, objectCreate(protoOf(NoSuchElementException)));
  captureStack(tmp, NoSuchElementException_init_$Create$_0);
  return tmp;
}
function NoSuchElementException() {
  captureStack(this, NoSuchElementException);
}
function ArithmeticException_init_$Init$($this) {
  RuntimeException_init_$Init$($this);
  ArithmeticException.call($this);
  return $this;
}
function ArithmeticException_init_$Create$() {
  var tmp = ArithmeticException_init_$Init$(objectCreate(protoOf(ArithmeticException)));
  captureStack(tmp, ArithmeticException_init_$Create$);
  return tmp;
}
function ArithmeticException_init_$Init$_0(message, $this) {
  RuntimeException_init_$Init$_0(message, $this);
  ArithmeticException.call($this);
  return $this;
}
function ArithmeticException_init_$Create$_0(message) {
  var tmp = ArithmeticException_init_$Init$_0(message, objectCreate(protoOf(ArithmeticException)));
  captureStack(tmp, ArithmeticException_init_$Create$_0);
  return tmp;
}
function ArithmeticException() {
  captureStack(this, ArithmeticException);
}
function ConcurrentModificationException_init_$Init$($this) {
  RuntimeException_init_$Init$($this);
  ConcurrentModificationException.call($this);
  return $this;
}
function ConcurrentModificationException_init_$Create$() {
  var tmp = ConcurrentModificationException_init_$Init$(objectCreate(protoOf(ConcurrentModificationException)));
  captureStack(tmp, ConcurrentModificationException_init_$Create$);
  return tmp;
}
function ConcurrentModificationException() {
  captureStack(this, ConcurrentModificationException);
}
function NullPointerException_init_$Init$($this) {
  RuntimeException_init_$Init$($this);
  NullPointerException.call($this);
  return $this;
}
function NullPointerException_init_$Create$() {
  var tmp = NullPointerException_init_$Init$(objectCreate(protoOf(NullPointerException)));
  captureStack(tmp, NullPointerException_init_$Create$);
  return tmp;
}
function NullPointerException() {
  captureStack(this, NullPointerException);
}
function NoWhenBranchMatchedException_init_$Init$($this) {
  RuntimeException_init_$Init$($this);
  NoWhenBranchMatchedException.call($this);
  return $this;
}
function NoWhenBranchMatchedException_init_$Create$() {
  var tmp = NoWhenBranchMatchedException_init_$Init$(objectCreate(protoOf(NoWhenBranchMatchedException)));
  captureStack(tmp, NoWhenBranchMatchedException_init_$Create$);
  return tmp;
}
function NoWhenBranchMatchedException() {
  captureStack(this, NoWhenBranchMatchedException);
}
function ClassCastException_init_$Init$($this) {
  RuntimeException_init_$Init$($this);
  ClassCastException.call($this);
  return $this;
}
function ClassCastException_init_$Create$() {
  var tmp = ClassCastException_init_$Init$(objectCreate(protoOf(ClassCastException)));
  captureStack(tmp, ClassCastException_init_$Create$);
  return tmp;
}
function ClassCastException() {
  captureStack(this, ClassCastException);
}
function fillFrom(src, dst) {
  var srcLen = src.length;
  var dstLen = dst.length;
  var index = 0;
  // Inline function 'kotlin.js.unsafeCast' call
  var arr = dst;
  while (index < srcLen && index < dstLen) {
    var tmp = index;
    var tmp0 = index;
    index = tmp0 + 1 | 0;
    arr[tmp] = src[tmp0];
  }
  return dst;
}
function arrayCopyResize(source, newSize, defaultValue) {
  // Inline function 'kotlin.js.unsafeCast' call
  var result = source.slice(0, newSize);
  // Inline function 'kotlin.copyArrayType' call
  if (source.$type$ !== undefined) {
    result.$type$ = source.$type$;
  }
  var index = source.length;
  if (newSize > index) {
    // Inline function 'kotlin.js.asDynamic' call
    result.length = newSize;
    while (index < newSize) {
      var tmp0 = index;
      index = tmp0 + 1 | 0;
      result[tmp0] = defaultValue;
    }
  }
  return result;
}
function roundToInt(_this__u8e3s4) {
  var tmp;
  if (isNaN_0(_this__u8e3s4)) {
    throw IllegalArgumentException_init_$Create$_0('Cannot round NaN value.');
  } else if (_this__u8e3s4 > 2147483647) {
    tmp = 2147483647;
  } else if (_this__u8e3s4 < -2147483648) {
    tmp = -2147483648;
  } else {
    tmp = numberToInt(Math.round(_this__u8e3s4));
  }
  return tmp;
}
function StringBuilder_init_$Init$(capacity, $this) {
  StringBuilder_init_$Init$_0($this);
  return $this;
}
function StringBuilder_init_$Create$(capacity) {
  return StringBuilder_init_$Init$(capacity, objectCreate(protoOf(StringBuilder)));
}
function StringBuilder_init_$Init$_0($this) {
  StringBuilder.call($this, '');
  return $this;
}
function StringBuilder_init_$Create$_0() {
  return StringBuilder_init_$Init$_0(objectCreate(protoOf(StringBuilder)));
}
function StringBuilder(content) {
  this.k5_1 = !(content === undefined) ? content : '';
}
protoOf(StringBuilder).a = function () {
  // Inline function 'kotlin.js.asDynamic' call
  return this.k5_1.length;
};
protoOf(StringBuilder).b = function (index) {
  // Inline function 'kotlin.text.getOrElse' call
  var this_0 = this.k5_1;
  // Inline function 'kotlin.contracts.contract' call
  var tmp;
  if (0 <= index ? index <= (charSequenceLength(this_0) - 1 | 0) : false) {
    tmp = charSequenceGet(this_0, index);
  } else {
    throw IndexOutOfBoundsException_init_$Create$_0('index: ' + index + ', length: ' + this.a() + '}');
  }
  return tmp;
};
protoOf(StringBuilder).c = function (startIndex, endIndex) {
  // Inline function 'kotlin.text.substring' call
  // Inline function 'kotlin.js.asDynamic' call
  return this.k5_1.substring(startIndex, endIndex);
};
protoOf(StringBuilder).n5 = function (value) {
  this.k5_1 = this.k5_1 + toString(value);
  return this;
};
protoOf(StringBuilder).f = function (value) {
  this.k5_1 = this.k5_1 + toString_0(value);
  return this;
};
protoOf(StringBuilder).l5 = function (value) {
  this.k5_1 = this.k5_1 + toString_0(value);
  return this;
};
protoOf(StringBuilder).d6 = function (value) {
  this.k5_1 = this.k5_1 + value;
  return this;
};
protoOf(StringBuilder).e6 = function (value) {
  return this.m5(value.toString());
};
protoOf(StringBuilder).m5 = function (value) {
  var tmp = this;
  var tmp_0 = this.k5_1;
  tmp.k5_1 = tmp_0 + (value == null ? 'null' : value);
  return this;
};
protoOf(StringBuilder).toString = function () {
  return this.k5_1;
};
function uppercaseChar(_this__u8e3s4) {
  // Inline function 'kotlin.text.uppercase' call
  // Inline function 'kotlin.js.unsafeCast' call
  // Inline function 'kotlin.js.asDynamic' call
  var uppercase = toString(_this__u8e3s4).toUpperCase();
  return uppercase.length > 1 ? _this__u8e3s4 : charSequenceGet(uppercase, 0);
}
function isWhitespace(_this__u8e3s4) {
  return isWhitespaceImpl(_this__u8e3s4);
}
function toString_2(_this__u8e3s4, radix) {
  // Inline function 'kotlin.js.asDynamic' call
  return _this__u8e3s4.toString(checkRadix(radix));
}
function checkRadix(radix) {
  if (!(2 <= radix ? radix <= 36 : false)) {
    throw IllegalArgumentException_init_$Create$_0('radix ' + radix + ' was not in valid range 2..36');
  }
  return radix;
}
function Companion_4() {
  Companion_instance_4 = this;
  this.f6_1 = new RegExp('[\\\\^$*+?.()|[\\]{}]', 'g');
  this.g6_1 = new RegExp('[\\\\$]', 'g');
  this.h6_1 = new RegExp('\\$', 'g');
}
protoOf(Companion_4).i6 = function (literal) {
  // Inline function 'kotlin.text.nativeReplace' call
  var pattern = this.f6_1;
  // Inline function 'kotlin.js.asDynamic' call
  return literal.replace(pattern, '\\$&');
};
protoOf(Companion_4).j6 = function (literal) {
  // Inline function 'kotlin.text.nativeReplace' call
  var pattern = this.h6_1;
  // Inline function 'kotlin.js.asDynamic' call
  return literal.replace(pattern, '$$$$');
};
var Companion_instance_4;
function Companion_getInstance_4() {
  if (Companion_instance_4 == null)
    new Companion_4();
  return Companion_instance_4;
}
function startsWith(_this__u8e3s4, prefix, ignoreCase) {
  ignoreCase = ignoreCase === VOID ? false : ignoreCase;
  if (!ignoreCase) {
    // Inline function 'kotlin.text.nativeStartsWith' call
    // Inline function 'kotlin.js.asDynamic' call
    return _this__u8e3s4.startsWith(prefix, 0);
  } else
    return regionMatches(_this__u8e3s4, 0, prefix, 0, prefix.length, ignoreCase);
}
function replace(_this__u8e3s4, oldValue, newValue, ignoreCase) {
  ignoreCase = ignoreCase === VOID ? false : ignoreCase;
  // Inline function 'kotlin.text.nativeReplace' call
  var pattern = new RegExp(Companion_getInstance_4().i6(oldValue), ignoreCase ? 'gui' : 'gu');
  var replacement = Companion_getInstance_4().j6(newValue);
  // Inline function 'kotlin.js.asDynamic' call
  return _this__u8e3s4.replace(pattern, replacement);
}
function endsWith(_this__u8e3s4, suffix, ignoreCase) {
  ignoreCase = ignoreCase === VOID ? false : ignoreCase;
  if (!ignoreCase) {
    // Inline function 'kotlin.text.nativeEndsWith' call
    // Inline function 'kotlin.js.asDynamic' call
    return _this__u8e3s4.endsWith(suffix);
  } else
    return regionMatches(_this__u8e3s4, _this__u8e3s4.length - suffix.length | 0, suffix, 0, suffix.length, ignoreCase);
}
function regionMatches(_this__u8e3s4, thisOffset, other, otherOffset, length, ignoreCase) {
  ignoreCase = ignoreCase === VOID ? false : ignoreCase;
  return regionMatchesImpl(_this__u8e3s4, thisOffset, other, otherOffset, length, ignoreCase);
}
function AbstractCollection$toString$lambda(this$0) {
  return function (it) {
    return it === this$0 ? '(this Collection)' : toString_0(it);
  };
}
function AbstractCollection() {
}
protoOf(AbstractCollection).f1 = function (element) {
  var tmp$ret$0;
  $l$block_0: {
    // Inline function 'kotlin.collections.any' call
    var tmp;
    if (isInterface(this, Collection)) {
      tmp = this.l();
    } else {
      tmp = false;
    }
    if (tmp) {
      tmp$ret$0 = false;
      break $l$block_0;
    }
    var tmp0_iterator = this.g();
    while (tmp0_iterator.h()) {
      var element_0 = tmp0_iterator.i();
      // Inline function 'kotlin.collections.AbstractCollection.contains.<anonymous>' call
      if (equals(element_0, element)) {
        tmp$ret$0 = true;
        break $l$block_0;
      }
    }
    tmp$ret$0 = false;
  }
  return tmp$ret$0;
};
protoOf(AbstractCollection).g1 = function (elements) {
  var tmp$ret$0;
  $l$block_0: {
    // Inline function 'kotlin.collections.all' call
    var tmp;
    if (isInterface(elements, Collection)) {
      tmp = elements.l();
    } else {
      tmp = false;
    }
    if (tmp) {
      tmp$ret$0 = true;
      break $l$block_0;
    }
    var tmp0_iterator = elements.g();
    while (tmp0_iterator.h()) {
      var element = tmp0_iterator.i();
      // Inline function 'kotlin.collections.AbstractCollection.containsAll.<anonymous>' call
      if (!this.f1(element)) {
        tmp$ret$0 = false;
        break $l$block_0;
      }
    }
    tmp$ret$0 = true;
  }
  return tmp$ret$0;
};
protoOf(AbstractCollection).l = function () {
  return this.j() === 0;
};
protoOf(AbstractCollection).toString = function () {
  return joinToString_0(this, ', ', '[', ']', VOID, VOID, AbstractCollection$toString$lambda(this));
};
protoOf(AbstractCollection).toArray = function () {
  return collectionToArray(this);
};
function IteratorImpl_0($outer) {
  this.l6_1 = $outer;
  this.k6_1 = 0;
}
protoOf(IteratorImpl_0).h = function () {
  return this.k6_1 < this.l6_1.j();
};
protoOf(IteratorImpl_0).i = function () {
  if (!this.h())
    throw NoSuchElementException_init_$Create$();
  var tmp1 = this.k6_1;
  this.k6_1 = tmp1 + 1 | 0;
  return this.l6_1.k(tmp1);
};
function Companion_5() {
  this.r2_1 = 2147483639;
}
protoOf(Companion_5).g3 = function (index, size) {
  if (index < 0 || index >= size) {
    throw IndexOutOfBoundsException_init_$Create$_0('index: ' + index + ', size: ' + size);
  }
};
protoOf(Companion_5).h3 = function (index, size) {
  if (index < 0 || index > size) {
    throw IndexOutOfBoundsException_init_$Create$_0('index: ' + index + ', size: ' + size);
  }
};
protoOf(Companion_5).p4 = function (oldCapacity, minCapacity) {
  var newCapacity = oldCapacity + (oldCapacity >> 1) | 0;
  if ((newCapacity - minCapacity | 0) < 0)
    newCapacity = minCapacity;
  if ((newCapacity - 2147483639 | 0) > 0)
    newCapacity = minCapacity > 2147483639 ? 2147483647 : 2147483639;
  return newCapacity;
};
protoOf(Companion_5).t2 = function (c) {
  var hashCode_0 = 1;
  var tmp0_iterator = c.g();
  while (tmp0_iterator.h()) {
    var e = tmp0_iterator.i();
    var tmp = imul_0(31, hashCode_0);
    var tmp2_elvis_lhs = e == null ? null : hashCode(e);
    hashCode_0 = tmp + (tmp2_elvis_lhs == null ? 0 : tmp2_elvis_lhs) | 0;
  }
  return hashCode_0;
};
protoOf(Companion_5).s2 = function (c, other) {
  if (!(c.j() === other.j()))
    return false;
  var otherIterator = other.g();
  var tmp0_iterator = c.g();
  while (tmp0_iterator.h()) {
    var elem = tmp0_iterator.i();
    var elemOther = otherIterator.i();
    if (!equals(elem, elemOther)) {
      return false;
    }
  }
  return true;
};
var Companion_instance_5;
function Companion_getInstance_5() {
  return Companion_instance_5;
}
function AbstractList() {
  AbstractCollection.call(this);
}
protoOf(AbstractList).g = function () {
  return new IteratorImpl_0(this);
};
protoOf(AbstractList).h1 = function (element) {
  var tmp$ret$1;
  $l$block: {
    // Inline function 'kotlin.collections.indexOfFirst' call
    var index = 0;
    var tmp0_iterator = this.g();
    while (tmp0_iterator.h()) {
      var item = tmp0_iterator.i();
      // Inline function 'kotlin.collections.AbstractList.indexOf.<anonymous>' call
      if (equals(item, element)) {
        tmp$ret$1 = index;
        break $l$block;
      }
      index = index + 1 | 0;
    }
    tmp$ret$1 = -1;
  }
  return tmp$ret$1;
};
protoOf(AbstractList).equals = function (other) {
  if (other === this)
    return true;
  if (!(!(other == null) ? isInterface(other, KtList) : false))
    return false;
  return Companion_instance_5.s2(this, other);
};
protoOf(AbstractList).hashCode = function () {
  return Companion_instance_5.t2(this);
};
function AbstractMap$keys$1$iterator$1($entryIterator) {
  this.m6_1 = $entryIterator;
}
protoOf(AbstractMap$keys$1$iterator$1).h = function () {
  return this.m6_1.h();
};
protoOf(AbstractMap$keys$1$iterator$1).i = function () {
  return this.m6_1.i().i1();
};
function toString_3($this, o) {
  return o === $this ? '(this Map)' : toString_0(o);
}
function implFindEntry($this, key) {
  var tmp$ret$1;
  $l$block: {
    // Inline function 'kotlin.collections.firstOrNull' call
    var tmp0_iterator = $this.n1().g();
    while (tmp0_iterator.h()) {
      var element = tmp0_iterator.i();
      // Inline function 'kotlin.collections.AbstractMap.implFindEntry.<anonymous>' call
      if (equals(element.i1(), key)) {
        tmp$ret$1 = element;
        break $l$block;
      }
    }
    tmp$ret$1 = null;
  }
  return tmp$ret$1;
}
function Companion_6() {
}
var Companion_instance_6;
function Companion_getInstance_6() {
  return Companion_instance_6;
}
function AbstractMap$keys$1(this$0) {
  this.n6_1 = this$0;
  AbstractSet.call(this);
}
protoOf(AbstractMap$keys$1).p3 = function (element) {
  return this.n6_1.k1(element);
};
protoOf(AbstractMap$keys$1).f1 = function (element) {
  if (!(element == null ? true : !(element == null)))
    return false;
  return this.p3((element == null ? true : !(element == null)) ? element : THROW_CCE());
};
protoOf(AbstractMap$keys$1).g = function () {
  var entryIterator = this.n6_1.n1().g();
  return new AbstractMap$keys$1$iterator$1(entryIterator);
};
protoOf(AbstractMap$keys$1).j = function () {
  return this.n6_1.j();
};
function AbstractMap$toString$lambda(this$0) {
  return function (it) {
    return this$0.o6(it);
  };
}
function AbstractMap() {
  this.a3_1 = null;
  this.b3_1 = null;
}
protoOf(AbstractMap).k1 = function (key) {
  return !(implFindEntry(this, key) == null);
};
protoOf(AbstractMap).c3 = function (entry) {
  if (!(!(entry == null) ? isInterface(entry, Entry) : false))
    return false;
  var key = entry.i1();
  var value = entry.j1();
  // Inline function 'kotlin.collections.get' call
  var ourValue = (isInterface(this, KtMap) ? this : THROW_CCE()).l1(key);
  if (!equals(value, ourValue)) {
    return false;
  }
  var tmp;
  if (ourValue == null) {
    // Inline function 'kotlin.collections.containsKey' call
    tmp = !(isInterface(this, KtMap) ? this : THROW_CCE()).k1(key);
  } else {
    tmp = false;
  }
  if (tmp) {
    return false;
  }
  return true;
};
protoOf(AbstractMap).equals = function (other) {
  if (other === this)
    return true;
  if (!(!(other == null) ? isInterface(other, KtMap) : false))
    return false;
  if (!(this.j() === other.j()))
    return false;
  var tmp$ret$0;
  $l$block_0: {
    // Inline function 'kotlin.collections.all' call
    var this_0 = other.n1();
    var tmp;
    if (isInterface(this_0, Collection)) {
      tmp = this_0.l();
    } else {
      tmp = false;
    }
    if (tmp) {
      tmp$ret$0 = true;
      break $l$block_0;
    }
    var tmp0_iterator = this_0.g();
    while (tmp0_iterator.h()) {
      var element = tmp0_iterator.i();
      // Inline function 'kotlin.collections.AbstractMap.equals.<anonymous>' call
      if (!this.c3(element)) {
        tmp$ret$0 = false;
        break $l$block_0;
      }
    }
    tmp$ret$0 = true;
  }
  return tmp$ret$0;
};
protoOf(AbstractMap).l1 = function (key) {
  var tmp0_safe_receiver = implFindEntry(this, key);
  return tmp0_safe_receiver == null ? null : tmp0_safe_receiver.j1();
};
protoOf(AbstractMap).hashCode = function () {
  return hashCode(this.n1());
};
protoOf(AbstractMap).l = function () {
  return this.j() === 0;
};
protoOf(AbstractMap).j = function () {
  return this.n1().j();
};
protoOf(AbstractMap).m1 = function () {
  if (this.a3_1 == null) {
    var tmp = this;
    tmp.a3_1 = new AbstractMap$keys$1(this);
  }
  return ensureNotNull(this.a3_1);
};
protoOf(AbstractMap).toString = function () {
  var tmp = this.n1();
  return joinToString_0(tmp, ', ', '{', '}', VOID, VOID, AbstractMap$toString$lambda(this));
};
protoOf(AbstractMap).o6 = function (entry) {
  return toString_3(this, entry.i1()) + '=' + toString_3(this, entry.j1());
};
function Companion_7() {
}
protoOf(Companion_7).e3 = function (c) {
  var hashCode_0 = 0;
  var tmp0_iterator = c.g();
  while (tmp0_iterator.h()) {
    var element = tmp0_iterator.i();
    var tmp = hashCode_0;
    var tmp2_elvis_lhs = element == null ? null : hashCode(element);
    hashCode_0 = tmp + (tmp2_elvis_lhs == null ? 0 : tmp2_elvis_lhs) | 0;
  }
  return hashCode_0;
};
protoOf(Companion_7).d3 = function (c, other) {
  if (!(c.j() === other.j()))
    return false;
  // Inline function 'kotlin.collections.containsAll' call
  return c.g1(other);
};
var Companion_instance_7;
function Companion_getInstance_7() {
  return Companion_instance_7;
}
function AbstractSet() {
  AbstractCollection.call(this);
}
protoOf(AbstractSet).equals = function (other) {
  if (other === this)
    return true;
  if (!(!(other == null) ? isInterface(other, KtSet) : false))
    return false;
  return Companion_instance_7.d3(this, other);
};
protoOf(AbstractSet).hashCode = function () {
  return Companion_instance_7.e3(this);
};
function collectionToArrayCommonImpl(collection) {
  if (collection.l()) {
    // Inline function 'kotlin.emptyArray' call
    return [];
  }
  // Inline function 'kotlin.arrayOfNulls' call
  var size = collection.j();
  var destination = fillArrayVal(Array(size), null);
  var iterator = collection.g();
  var index = 0;
  while (iterator.h()) {
    var tmp0 = index;
    index = tmp0 + 1 | 0;
    destination[tmp0] = iterator.i();
  }
  return destination;
}
function listOf_0(elements) {
  return elements.length > 0 ? asList(elements) : emptyList();
}
function listOfNotNull(elements) {
  return filterNotNull(elements);
}
function mutableListOf(elements) {
  return elements.length === 0 ? ArrayList_init_$Create$() : ArrayList_init_$Create$_1(new ArrayAsCollection(elements, true));
}
function emptyList() {
  return EmptyList_getInstance();
}
function optimizeReadOnlyList(_this__u8e3s4) {
  switch (_this__u8e3s4.j()) {
    case 0:
      return emptyList();
    case 1:
      return listOf(_this__u8e3s4.k(0));
    default:
      return _this__u8e3s4;
  }
}
function ArrayAsCollection(values, isVarargs) {
  this.p6_1 = values;
  this.q6_1 = isVarargs;
}
protoOf(ArrayAsCollection).j = function () {
  return this.p6_1.length;
};
protoOf(ArrayAsCollection).l = function () {
  // Inline function 'kotlin.collections.isEmpty' call
  return this.p6_1.length === 0;
};
protoOf(ArrayAsCollection).r6 = function (element) {
  return contains(this.p6_1, element);
};
protoOf(ArrayAsCollection).f1 = function (element) {
  if (!(element == null ? true : !(element == null)))
    return false;
  return this.r6((element == null ? true : !(element == null)) ? element : THROW_CCE());
};
protoOf(ArrayAsCollection).s6 = function (elements) {
  var tmp$ret$0;
  $l$block_0: {
    // Inline function 'kotlin.collections.all' call
    var tmp;
    if (isInterface(elements, Collection)) {
      tmp = elements.l();
    } else {
      tmp = false;
    }
    if (tmp) {
      tmp$ret$0 = true;
      break $l$block_0;
    }
    var tmp0_iterator = elements.g();
    while (tmp0_iterator.h()) {
      var element = tmp0_iterator.i();
      // Inline function 'kotlin.collections.ArrayAsCollection.containsAll.<anonymous>' call
      if (!this.r6(element)) {
        tmp$ret$0 = false;
        break $l$block_0;
      }
    }
    tmp$ret$0 = true;
  }
  return tmp$ret$0;
};
protoOf(ArrayAsCollection).g1 = function (elements) {
  return this.s6(elements);
};
protoOf(ArrayAsCollection).g = function () {
  return arrayIterator(this.p6_1);
};
function EmptyList() {
  EmptyList_instance = this;
  this.t6_1 = new Long(-1478467534, -1720727600);
}
protoOf(EmptyList).equals = function (other) {
  var tmp;
  if (!(other == null) ? isInterface(other, KtList) : false) {
    tmp = other.l();
  } else {
    tmp = false;
  }
  return tmp;
};
protoOf(EmptyList).hashCode = function () {
  return 1;
};
protoOf(EmptyList).toString = function () {
  return '[]';
};
protoOf(EmptyList).j = function () {
  return 0;
};
protoOf(EmptyList).l = function () {
  return true;
};
protoOf(EmptyList).u6 = function (element) {
  return false;
};
protoOf(EmptyList).f1 = function (element) {
  if (!false)
    return false;
  var tmp;
  if (false) {
    tmp = element;
  } else {
    tmp = THROW_CCE();
  }
  return this.u6(tmp);
};
protoOf(EmptyList).v6 = function (elements) {
  return elements.l();
};
protoOf(EmptyList).g1 = function (elements) {
  return this.v6(elements);
};
protoOf(EmptyList).k = function (index) {
  throw IndexOutOfBoundsException_init_$Create$_0("Empty list doesn't contain element at index " + index + '.');
};
protoOf(EmptyList).w6 = function (element) {
  return -1;
};
protoOf(EmptyList).h1 = function (element) {
  if (!false)
    return -1;
  var tmp;
  if (false) {
    tmp = element;
  } else {
    tmp = THROW_CCE();
  }
  return this.w6(tmp);
};
protoOf(EmptyList).g = function () {
  return EmptyIterator_instance;
};
var EmptyList_instance;
function EmptyList_getInstance() {
  if (EmptyList_instance == null)
    new EmptyList();
  return EmptyList_instance;
}
function EmptyIterator() {
}
protoOf(EmptyIterator).h = function () {
  return false;
};
protoOf(EmptyIterator).i = function () {
  throw NoSuchElementException_init_$Create$();
};
var EmptyIterator_instance;
function EmptyIterator_getInstance() {
  return EmptyIterator_instance;
}
function arrayListOf(elements) {
  return elements.length === 0 ? ArrayList_init_$Create$() : ArrayList_init_$Create$_1(new ArrayAsCollection(elements, true));
}
function throwCountOverflow() {
  throw ArithmeticException_init_$Create$_0('Count overflow has happened.');
}
function throwIndexOverflow() {
  throw ArithmeticException_init_$Create$_0('Index overflow has happened.');
}
function get_lastIndex_0(_this__u8e3s4) {
  return _this__u8e3s4.j() - 1 | 0;
}
function IndexedValue(index, value) {
  this.x6_1 = index;
  this.y6_1 = value;
}
protoOf(IndexedValue).toString = function () {
  return 'IndexedValue(index=' + this.x6_1 + ', value=' + toString_0(this.y6_1) + ')';
};
protoOf(IndexedValue).hashCode = function () {
  var result = this.x6_1;
  result = imul_0(result, 31) + (this.y6_1 == null ? 0 : hashCode(this.y6_1)) | 0;
  return result;
};
protoOf(IndexedValue).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof IndexedValue))
    return false;
  var tmp0_other_with_cast = other instanceof IndexedValue ? other : THROW_CCE();
  if (!(this.x6_1 === tmp0_other_with_cast.x6_1))
    return false;
  if (!equals(this.y6_1, tmp0_other_with_cast.y6_1))
    return false;
  return true;
};
function collectionSizeOrDefault(_this__u8e3s4, default_0) {
  var tmp;
  if (isInterface(_this__u8e3s4, Collection)) {
    tmp = _this__u8e3s4.j();
  } else {
    tmp = default_0;
  }
  return tmp;
}
function IndexingIterable(iteratorFactory) {
  this.z6_1 = iteratorFactory;
}
protoOf(IndexingIterable).g = function () {
  return new IndexingIterator(this.z6_1());
};
function IndexingIterator(iterator) {
  this.a7_1 = iterator;
  this.b7_1 = 0;
}
protoOf(IndexingIterator).h = function () {
  return this.a7_1.h();
};
protoOf(IndexingIterator).i = function () {
  var tmp1 = this.b7_1;
  this.b7_1 = tmp1 + 1 | 0;
  return new IndexedValue(checkIndexOverflow(tmp1), this.a7_1.i());
};
function getOrImplicitDefault(_this__u8e3s4, key) {
  if (isInterface(_this__u8e3s4, MapWithDefault))
    return _this__u8e3s4.c7(key);
  var tmp$ret$0;
  $l$block: {
    // Inline function 'kotlin.collections.getOrElseNullable' call
    var value = _this__u8e3s4.l1(key);
    if (value == null && !_this__u8e3s4.k1(key)) {
      throw NoSuchElementException_init_$Create$_0('Key ' + toString_0(key) + ' is missing in the map.');
    } else {
      tmp$ret$0 = (value == null ? true : !(value == null)) ? value : THROW_CCE();
      break $l$block;
    }
  }
  return tmp$ret$0;
}
function MapWithDefault() {
}
function mapOf(pairs) {
  return pairs.length > 0 ? toMap(pairs, LinkedHashMap_init_$Create$_0(mapCapacity(pairs.length))) : emptyMap();
}
function toMutableMap(_this__u8e3s4) {
  return LinkedHashMap_init_$Create$_1(_this__u8e3s4);
}
function getValue(_this__u8e3s4, key) {
  return getOrImplicitDefault(_this__u8e3s4, key);
}
function toMap(_this__u8e3s4, destination) {
  // Inline function 'kotlin.apply' call
  // Inline function 'kotlin.contracts.contract' call
  // Inline function 'kotlin.collections.toMap.<anonymous>' call
  putAll(destination, _this__u8e3s4);
  return destination;
}
function emptyMap() {
  var tmp = EmptyMap_getInstance();
  return isInterface(tmp, KtMap) ? tmp : THROW_CCE();
}
function putAll(_this__u8e3s4, pairs) {
  var inductionVariable = 0;
  var last = pairs.length;
  while (inductionVariable < last) {
    var tmp1_loop_parameter = pairs[inductionVariable];
    inductionVariable = inductionVariable + 1 | 0;
    var key = tmp1_loop_parameter.f7();
    var value = tmp1_loop_parameter.g7();
    _this__u8e3s4.z2(key, value);
  }
}
function EmptyMap() {
  EmptyMap_instance = this;
  this.h7_1 = new Long(-888910638, 1920087921);
}
protoOf(EmptyMap).equals = function (other) {
  var tmp;
  if (!(other == null) ? isInterface(other, KtMap) : false) {
    tmp = other.l();
  } else {
    tmp = false;
  }
  return tmp;
};
protoOf(EmptyMap).hashCode = function () {
  return 0;
};
protoOf(EmptyMap).toString = function () {
  return '{}';
};
protoOf(EmptyMap).j = function () {
  return 0;
};
protoOf(EmptyMap).l = function () {
  return true;
};
protoOf(EmptyMap).i7 = function (key) {
  return false;
};
protoOf(EmptyMap).k1 = function (key) {
  if (!(key == null ? true : !(key == null)))
    return false;
  return this.i7((key == null ? true : !(key == null)) ? key : THROW_CCE());
};
protoOf(EmptyMap).j7 = function (key) {
  return null;
};
protoOf(EmptyMap).l1 = function (key) {
  if (!(key == null ? true : !(key == null)))
    return null;
  return this.j7((key == null ? true : !(key == null)) ? key : THROW_CCE());
};
protoOf(EmptyMap).n1 = function () {
  return EmptySet_getInstance();
};
protoOf(EmptyMap).m1 = function () {
  return EmptySet_getInstance();
};
var EmptyMap_instance;
function EmptyMap_getInstance() {
  if (EmptyMap_instance == null)
    new EmptyMap();
  return EmptyMap_instance;
}
function addAll(_this__u8e3s4, elements) {
  if (isInterface(elements, Collection))
    return _this__u8e3s4.p(elements);
  else {
    var result = false;
    var tmp1_iterator = elements.g();
    while (tmp1_iterator.h()) {
      var item = tmp1_iterator.i();
      if (_this__u8e3s4.e(item))
        result = true;
    }
    return result;
  }
}
function retainAll(_this__u8e3s4, elements) {
  return _this__u8e3s4.j2(convertToListIfNotCollection(elements));
}
function convertToListIfNotCollection(_this__u8e3s4) {
  var tmp;
  if (isInterface(_this__u8e3s4, Collection)) {
    tmp = _this__u8e3s4;
  } else {
    tmp = toList(_this__u8e3s4);
  }
  return tmp;
}
function removeAll(_this__u8e3s4, predicate) {
  return filterInPlace(_this__u8e3s4, predicate, true);
}
function removeAll_0(_this__u8e3s4, predicate) {
  return filterInPlace_0(_this__u8e3s4, predicate, true);
}
function filterInPlace(_this__u8e3s4, predicate, predicateResultToRemove) {
  if (!isInterface(_this__u8e3s4, RandomAccess)) {
    return filterInPlace_0(isInterface(_this__u8e3s4, MutableIterable) ? _this__u8e3s4 : THROW_CCE(), predicate, predicateResultToRemove);
  }
  var writeIndex = 0;
  var inductionVariable = 0;
  var last = get_lastIndex_0(_this__u8e3s4);
  if (inductionVariable <= last)
    $l$loop: do {
      var readIndex = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      var element = _this__u8e3s4.k(readIndex);
      if (predicate(element) === predicateResultToRemove)
        continue $l$loop;
      if (!(writeIndex === readIndex)) {
        _this__u8e3s4.h2(writeIndex, element);
      }
      writeIndex = writeIndex + 1 | 0;
    }
     while (!(readIndex === last));
  if (writeIndex < _this__u8e3s4.j()) {
    var inductionVariable_0 = get_lastIndex_0(_this__u8e3s4);
    var last_0 = writeIndex;
    if (last_0 <= inductionVariable_0)
      do {
        var removeIndex = inductionVariable_0;
        inductionVariable_0 = inductionVariable_0 + -1 | 0;
        _this__u8e3s4.p2(removeIndex);
      }
       while (!(removeIndex === last_0));
    return true;
  } else {
    return false;
  }
}
function filterInPlace_0(_this__u8e3s4, predicate, predicateResultToRemove) {
  var result = false;
  // Inline function 'kotlin.with' call
  // Inline function 'kotlin.contracts.contract' call
  var $this$with = _this__u8e3s4.g();
  while ($this$with.h())
    if (predicate($this$with.i()) === predicateResultToRemove) {
      $this$with.n2();
      result = true;
    }
  return result;
}
function IntIterator() {
}
protoOf(IntIterator).i = function () {
  return this.k7();
};
function CharIterator() {
}
protoOf(CharIterator).l7 = function () {
  return this.m7();
};
protoOf(CharIterator).i = function () {
  return new Char(this.l7());
};
function setOf_0(elements) {
  return toSet(elements);
}
function emptySet() {
  return EmptySet_getInstance();
}
function optimizeReadOnlySet(_this__u8e3s4) {
  switch (_this__u8e3s4.j()) {
    case 0:
      return emptySet();
    case 1:
      return setOf(_this__u8e3s4.g().i());
    default:
      return _this__u8e3s4;
  }
}
function EmptySet() {
  EmptySet_instance = this;
  this.n7_1 = new Long(1993859828, 793161749);
}
protoOf(EmptySet).equals = function (other) {
  var tmp;
  if (!(other == null) ? isInterface(other, KtSet) : false) {
    tmp = other.l();
  } else {
    tmp = false;
  }
  return tmp;
};
protoOf(EmptySet).hashCode = function () {
  return 0;
};
protoOf(EmptySet).toString = function () {
  return '[]';
};
protoOf(EmptySet).j = function () {
  return 0;
};
protoOf(EmptySet).l = function () {
  return true;
};
protoOf(EmptySet).u6 = function (element) {
  return false;
};
protoOf(EmptySet).f1 = function (element) {
  if (!false)
    return false;
  var tmp;
  if (false) {
    tmp = element;
  } else {
    tmp = THROW_CCE();
  }
  return this.u6(tmp);
};
protoOf(EmptySet).v6 = function (elements) {
  return elements.l();
};
protoOf(EmptySet).g1 = function (elements) {
  return this.v6(elements);
};
protoOf(EmptySet).g = function () {
  return EmptyIterator_instance;
};
var EmptySet_instance;
function EmptySet_getInstance() {
  if (EmptySet_instance == null)
    new EmptySet();
  return EmptySet_instance;
}
function hashSetOf(elements) {
  return toCollection(elements, HashSet_init_$Create$_0(mapCapacity(elements.length)));
}
function compareValues(a, b) {
  if (a === b)
    return 0;
  if (a == null)
    return -1;
  if (b == null)
    return 1;
  return compareTo((!(a == null) ? isComparable(a) : false) ? a : THROW_CCE(), b);
}
function enumEntries(entries) {
  return new EnumEntriesList(entries);
}
function EnumEntriesList(entries) {
  AbstractList.call(this);
  this.o7_1 = entries;
}
protoOf(EnumEntriesList).j = function () {
  return this.o7_1.length;
};
protoOf(EnumEntriesList).k = function (index) {
  Companion_instance_5.g3(index, this.o7_1.length);
  return this.o7_1[index];
};
protoOf(EnumEntriesList).p7 = function (element) {
  if (element === null)
    return false;
  var target = getOrNull(this.o7_1, element.p1_1);
  return target === element;
};
protoOf(EnumEntriesList).f1 = function (element) {
  if (!(element instanceof Enum))
    return false;
  return this.p7(element instanceof Enum ? element : THROW_CCE());
};
protoOf(EnumEntriesList).q7 = function (element) {
  if (element === null)
    return -1;
  var ordinal = element.p1_1;
  var target = getOrNull(this.o7_1, ordinal);
  return target === element ? ordinal : -1;
};
protoOf(EnumEntriesList).h1 = function (element) {
  if (!(element instanceof Enum))
    return -1;
  return this.q7(element instanceof Enum ? element : THROW_CCE());
};
function getProgressionLastElement(start, end, step) {
  var tmp;
  if (step > 0) {
    tmp = start >= end ? end : end - differenceModulo(end, start, step) | 0;
  } else if (step < 0) {
    tmp = start <= end ? end : end + differenceModulo(start, end, -step | 0) | 0;
  } else {
    throw IllegalArgumentException_init_$Create$_0('Step is zero.');
  }
  return tmp;
}
function differenceModulo(a, b, c) {
  return mod(mod(a, c) - mod(b, c) | 0, c);
}
function mod(a, b) {
  var mod = a % b | 0;
  return mod >= 0 ? mod : mod + b | 0;
}
function Companion_8() {
  Companion_instance_8 = this;
  this.q_1 = new IntRange(1, 0);
}
var Companion_instance_8;
function Companion_getInstance_8() {
  if (Companion_instance_8 == null)
    new Companion_8();
  return Companion_instance_8;
}
function IntRange(start, endInclusive) {
  Companion_getInstance_8();
  IntProgression.call(this, start, endInclusive, 1);
}
protoOf(IntRange).u7 = function () {
  return this.v7_1;
};
protoOf(IntRange).y7 = function () {
  return this.w7_1;
};
protoOf(IntRange).l = function () {
  return this.v7_1 > this.w7_1;
};
protoOf(IntRange).equals = function (other) {
  var tmp;
  if (other instanceof IntRange) {
    tmp = this.l() && other.l() || (this.v7_1 === other.v7_1 && this.w7_1 === other.w7_1);
  } else {
    tmp = false;
  }
  return tmp;
};
protoOf(IntRange).hashCode = function () {
  return this.l() ? -1 : imul_0(31, this.v7_1) + this.w7_1 | 0;
};
protoOf(IntRange).toString = function () {
  return '' + this.v7_1 + '..' + this.w7_1;
};
function IntProgressionIterator(first, last, step) {
  IntIterator.call(this);
  this.z7_1 = step;
  this.a8_1 = last;
  this.b8_1 = this.z7_1 > 0 ? first <= last : first >= last;
  this.c8_1 = this.b8_1 ? first : this.a8_1;
}
protoOf(IntProgressionIterator).h = function () {
  return this.b8_1;
};
protoOf(IntProgressionIterator).k7 = function () {
  var value = this.c8_1;
  if (value === this.a8_1) {
    if (!this.b8_1)
      throw NoSuchElementException_init_$Create$();
    this.b8_1 = false;
  } else {
    this.c8_1 = this.c8_1 + this.z7_1 | 0;
  }
  return value;
};
function Companion_9() {
}
protoOf(Companion_9).r = function (rangeStart, rangeEnd, step) {
  return new IntProgression(rangeStart, rangeEnd, step);
};
var Companion_instance_9;
function Companion_getInstance_9() {
  return Companion_instance_9;
}
function IntProgression(start, endInclusive, step) {
  if (step === 0)
    throw IllegalArgumentException_init_$Create$_0('Step must be non-zero.');
  if (step === -2147483648)
    throw IllegalArgumentException_init_$Create$_0('Step must be greater than Int.MIN_VALUE to avoid overflow on negation.');
  this.v7_1 = start;
  this.w7_1 = getProgressionLastElement(start, endInclusive, step);
  this.x7_1 = step;
}
protoOf(IntProgression).g = function () {
  return new IntProgressionIterator(this.v7_1, this.w7_1, this.x7_1);
};
protoOf(IntProgression).l = function () {
  return this.x7_1 > 0 ? this.v7_1 > this.w7_1 : this.v7_1 < this.w7_1;
};
protoOf(IntProgression).equals = function (other) {
  var tmp;
  if (other instanceof IntProgression) {
    tmp = this.l() && other.l() || (this.v7_1 === other.v7_1 && this.w7_1 === other.w7_1 && this.x7_1 === other.x7_1);
  } else {
    tmp = false;
  }
  return tmp;
};
protoOf(IntProgression).hashCode = function () {
  return this.l() ? -1 : imul_0(31, imul_0(31, this.v7_1) + this.w7_1 | 0) + this.x7_1 | 0;
};
protoOf(IntProgression).toString = function () {
  return this.x7_1 > 0 ? '' + this.v7_1 + '..' + this.w7_1 + ' step ' + this.x7_1 : '' + this.v7_1 + ' downTo ' + this.w7_1 + ' step ' + (-this.x7_1 | 0);
};
function appendElement(_this__u8e3s4, element, transform) {
  if (!(transform == null)) {
    _this__u8e3s4.f(transform(element));
  } else {
    if (element == null ? true : isCharSequence(element)) {
      _this__u8e3s4.f(element);
    } else {
      if (element instanceof Char) {
        _this__u8e3s4.n5(element.t_1);
      } else {
        _this__u8e3s4.f(toString_0(element));
      }
    }
  }
}
function equals_0(_this__u8e3s4, other, ignoreCase) {
  ignoreCase = ignoreCase === VOID ? false : ignoreCase;
  if (_this__u8e3s4 === other)
    return true;
  if (!ignoreCase)
    return false;
  var thisUpper = uppercaseChar(_this__u8e3s4);
  var otherUpper = uppercaseChar(other);
  var tmp;
  if (thisUpper === otherUpper) {
    tmp = true;
  } else {
    // Inline function 'kotlin.text.lowercaseChar' call
    // Inline function 'kotlin.text.lowercase' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp$ret$2 = toString(thisUpper).toLowerCase();
    var tmp_0 = charSequenceGet(tmp$ret$2, 0);
    // Inline function 'kotlin.text.lowercaseChar' call
    // Inline function 'kotlin.text.lowercase' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp$ret$6 = toString(otherUpper).toLowerCase();
    tmp = tmp_0 === charSequenceGet(tmp$ret$6, 0);
  }
  return tmp;
}
function iterator(_this__u8e3s4) {
  return new iterator$1(_this__u8e3s4);
}
function split(_this__u8e3s4, delimiters, ignoreCase, limit) {
  ignoreCase = ignoreCase === VOID ? false : ignoreCase;
  limit = limit === VOID ? 0 : limit;
  if (delimiters.length === 1) {
    var delimiter = delimiters[0];
    // Inline function 'kotlin.text.isEmpty' call
    if (!(charSequenceLength(delimiter) === 0)) {
      return split_0(_this__u8e3s4, delimiter, ignoreCase, limit);
    }
  }
  // Inline function 'kotlin.collections.map' call
  var this_0 = asIterable(rangesDelimitedBy(_this__u8e3s4, delimiters, VOID, ignoreCase, limit));
  // Inline function 'kotlin.collections.mapTo' call
  var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
  var tmp0_iterator = this_0.g();
  while (tmp0_iterator.h()) {
    var item = tmp0_iterator.i();
    // Inline function 'kotlin.text.split.<anonymous>' call
    var tmp$ret$1 = substring(_this__u8e3s4, item);
    destination.e(tmp$ret$1);
  }
  return destination;
}
function padStart(_this__u8e3s4, length, padChar) {
  padChar = padChar === VOID ? _Char___init__impl__6a9atx(32) : padChar;
  return toString_1(padStart_0(isCharSequence(_this__u8e3s4) ? _this__u8e3s4 : THROW_CCE(), length, padChar));
}
function removeSuffix(_this__u8e3s4, suffix) {
  if (endsWith_0(_this__u8e3s4, suffix)) {
    // Inline function 'kotlin.text.substring' call
    var endIndex = _this__u8e3s4.length - charSequenceLength(suffix) | 0;
    // Inline function 'kotlin.js.asDynamic' call
    return _this__u8e3s4.substring(0, endIndex);
  }
  return _this__u8e3s4;
}
function contains_0(_this__u8e3s4, other, ignoreCase) {
  ignoreCase = ignoreCase === VOID ? false : ignoreCase;
  var tmp;
  if (typeof other === 'string') {
    tmp = indexOf_0(_this__u8e3s4, other, VOID, ignoreCase) >= 0;
  } else {
    tmp = indexOf_1(_this__u8e3s4, other, 0, charSequenceLength(_this__u8e3s4), ignoreCase) >= 0;
  }
  return tmp;
}
function removePrefix(_this__u8e3s4, prefix) {
  if (startsWith_0(_this__u8e3s4, prefix)) {
    // Inline function 'kotlin.text.substring' call
    var startIndex = charSequenceLength(prefix);
    // Inline function 'kotlin.js.asDynamic' call
    return _this__u8e3s4.substring(startIndex);
  }
  return _this__u8e3s4;
}
function trim(_this__u8e3s4) {
  // Inline function 'kotlin.text.trim' call
  var startIndex = 0;
  var endIndex = charSequenceLength(_this__u8e3s4) - 1 | 0;
  var startFound = false;
  $l$loop: while (startIndex <= endIndex) {
    var index = !startFound ? startIndex : endIndex;
    var p0 = charSequenceGet(_this__u8e3s4, index);
    var match = isWhitespace(p0);
    if (!startFound) {
      if (!match)
        startFound = true;
      else
        startIndex = startIndex + 1 | 0;
    } else {
      if (!match)
        break $l$loop;
      else
        endIndex = endIndex - 1 | 0;
    }
  }
  return charSequenceSubSequence(_this__u8e3s4, startIndex, endIndex + 1 | 0);
}
function split_0(_this__u8e3s4, delimiter, ignoreCase, limit) {
  requireNonNegativeLimit(limit);
  var currentOffset = 0;
  var nextIndex = indexOf_0(_this__u8e3s4, delimiter, currentOffset, ignoreCase);
  if (nextIndex === -1 || limit === 1) {
    return listOf(toString_1(_this__u8e3s4));
  }
  var isLimited = limit > 0;
  var result = ArrayList_init_$Create$_0(isLimited ? coerceAtMost(limit, 10) : 10);
  $l$loop: do {
    // Inline function 'kotlin.text.substring' call
    var startIndex = currentOffset;
    var endIndex = nextIndex;
    var tmp$ret$0 = toString_1(charSequenceSubSequence(_this__u8e3s4, startIndex, endIndex));
    result.e(tmp$ret$0);
    currentOffset = nextIndex + delimiter.length | 0;
    if (isLimited && result.j() === (limit - 1 | 0))
      break $l$loop;
    nextIndex = indexOf_0(_this__u8e3s4, delimiter, currentOffset, ignoreCase);
  }
   while (!(nextIndex === -1));
  // Inline function 'kotlin.text.substring' call
  var startIndex_0 = currentOffset;
  var endIndex_0 = charSequenceLength(_this__u8e3s4);
  var tmp$ret$1 = toString_1(charSequenceSubSequence(_this__u8e3s4, startIndex_0, endIndex_0));
  result.e(tmp$ret$1);
  return result;
}
function substring(_this__u8e3s4, range) {
  return toString_1(charSequenceSubSequence(_this__u8e3s4, range.u7(), range.y7() + 1 | 0));
}
function rangesDelimitedBy(_this__u8e3s4, delimiters, startIndex, ignoreCase, limit) {
  startIndex = startIndex === VOID ? 0 : startIndex;
  ignoreCase = ignoreCase === VOID ? false : ignoreCase;
  limit = limit === VOID ? 0 : limit;
  requireNonNegativeLimit(limit);
  var delimitersList = asList(delimiters);
  return new DelimitedRangesSequence(_this__u8e3s4, startIndex, limit, rangesDelimitedBy$lambda(delimitersList, ignoreCase));
}
function padStart_0(_this__u8e3s4, length, padChar) {
  padChar = padChar === VOID ? _Char___init__impl__6a9atx(32) : padChar;
  if (length < 0)
    throw IllegalArgumentException_init_$Create$_0('Desired length ' + length + ' is less than zero.');
  if (length <= charSequenceLength(_this__u8e3s4))
    return charSequenceSubSequence(_this__u8e3s4, 0, charSequenceLength(_this__u8e3s4));
  var sb = StringBuilder_init_$Create$(length);
  var inductionVariable = 1;
  var last = length - charSequenceLength(_this__u8e3s4) | 0;
  if (inductionVariable <= last)
    do {
      var i = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      sb.n5(padChar);
    }
     while (!(i === last));
  sb.f(_this__u8e3s4);
  return sb;
}
function endsWith_0(_this__u8e3s4, suffix, ignoreCase) {
  ignoreCase = ignoreCase === VOID ? false : ignoreCase;
  var tmp;
  var tmp_0;
  if (!ignoreCase) {
    tmp_0 = typeof _this__u8e3s4 === 'string';
  } else {
    tmp_0 = false;
  }
  if (tmp_0) {
    tmp = typeof suffix === 'string';
  } else {
    tmp = false;
  }
  if (tmp)
    return endsWith(_this__u8e3s4, suffix);
  else {
    return regionMatchesImpl(_this__u8e3s4, charSequenceLength(_this__u8e3s4) - charSequenceLength(suffix) | 0, suffix, 0, charSequenceLength(suffix), ignoreCase);
  }
}
function indexOf_0(_this__u8e3s4, string, startIndex, ignoreCase) {
  startIndex = startIndex === VOID ? 0 : startIndex;
  ignoreCase = ignoreCase === VOID ? false : ignoreCase;
  var tmp;
  var tmp_0;
  if (ignoreCase) {
    tmp_0 = true;
  } else {
    tmp_0 = !(typeof _this__u8e3s4 === 'string');
  }
  if (tmp_0) {
    tmp = indexOf_1(_this__u8e3s4, string, startIndex, charSequenceLength(_this__u8e3s4), ignoreCase);
  } else {
    // Inline function 'kotlin.text.nativeIndexOf' call
    // Inline function 'kotlin.js.asDynamic' call
    tmp = _this__u8e3s4.indexOf(string, startIndex);
  }
  return tmp;
}
function indexOf_1(_this__u8e3s4, other, startIndex, endIndex, ignoreCase, last) {
  last = last === VOID ? false : last;
  var indices = !last ? numberRangeToNumber(coerceAtLeast(startIndex, 0), coerceAtMost(endIndex, charSequenceLength(_this__u8e3s4))) : downTo(coerceAtMost(startIndex, get_lastIndex_1(_this__u8e3s4)), coerceAtLeast(endIndex, 0));
  var tmp;
  if (typeof _this__u8e3s4 === 'string') {
    tmp = typeof other === 'string';
  } else {
    tmp = false;
  }
  if (tmp) {
    var inductionVariable = indices.v7_1;
    var last_0 = indices.w7_1;
    var step = indices.x7_1;
    if (step > 0 && inductionVariable <= last_0 || (step < 0 && last_0 <= inductionVariable))
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + step | 0;
        if (regionMatches(other, 0, _this__u8e3s4, index, charSequenceLength(other), ignoreCase))
          return index;
      }
       while (!(index === last_0));
  } else {
    var inductionVariable_0 = indices.v7_1;
    var last_1 = indices.w7_1;
    var step_0 = indices.x7_1;
    if (step_0 > 0 && inductionVariable_0 <= last_1 || (step_0 < 0 && last_1 <= inductionVariable_0))
      do {
        var index_0 = inductionVariable_0;
        inductionVariable_0 = inductionVariable_0 + step_0 | 0;
        if (regionMatchesImpl(other, 0, _this__u8e3s4, index_0, charSequenceLength(other), ignoreCase))
          return index_0;
      }
       while (!(index_0 === last_1));
  }
  return -1;
}
function startsWith_0(_this__u8e3s4, prefix, ignoreCase) {
  ignoreCase = ignoreCase === VOID ? false : ignoreCase;
  var tmp;
  var tmp_0;
  if (!ignoreCase) {
    tmp_0 = typeof _this__u8e3s4 === 'string';
  } else {
    tmp_0 = false;
  }
  if (tmp_0) {
    tmp = typeof prefix === 'string';
  } else {
    tmp = false;
  }
  if (tmp)
    return startsWith(_this__u8e3s4, prefix);
  else {
    return regionMatchesImpl(_this__u8e3s4, 0, prefix, 0, charSequenceLength(prefix), ignoreCase);
  }
}
function requireNonNegativeLimit(limit) {
  // Inline function 'kotlin.contracts.contract' call
  var tmp;
  if (!(limit >= 0)) {
    // Inline function 'kotlin.text.requireNonNegativeLimit.<anonymous>' call
    var message = 'Limit must be non-negative, but was ' + limit;
    throw IllegalArgumentException_init_$Create$_0(toString_1(message));
  }
  return tmp;
}
function calcNext($this) {
  if ($this.f8_1 < 0) {
    $this.d8_1 = 0;
    $this.g8_1 = null;
  } else {
    var tmp;
    var tmp_0;
    if ($this.i8_1.l8_1 > 0) {
      $this.h8_1 = $this.h8_1 + 1 | 0;
      tmp_0 = $this.h8_1 >= $this.i8_1.l8_1;
    } else {
      tmp_0 = false;
    }
    if (tmp_0) {
      tmp = true;
    } else {
      tmp = $this.f8_1 > charSequenceLength($this.i8_1.j8_1);
    }
    if (tmp) {
      $this.g8_1 = numberRangeToNumber($this.e8_1, get_lastIndex_1($this.i8_1.j8_1));
      $this.f8_1 = -1;
    } else {
      var match = $this.i8_1.m8_1($this.i8_1.j8_1, $this.f8_1);
      if (match == null) {
        $this.g8_1 = numberRangeToNumber($this.e8_1, get_lastIndex_1($this.i8_1.j8_1));
        $this.f8_1 = -1;
      } else {
        var index = match.f7();
        var length = match.g7();
        $this.g8_1 = until($this.e8_1, index);
        $this.e8_1 = index + length | 0;
        $this.f8_1 = $this.e8_1 + (length === 0 ? 1 : 0) | 0;
      }
    }
    $this.d8_1 = 1;
  }
}
function DelimitedRangesSequence$iterator$1(this$0) {
  this.i8_1 = this$0;
  this.d8_1 = -1;
  this.e8_1 = coerceIn(this$0.k8_1, 0, charSequenceLength(this$0.j8_1));
  this.f8_1 = this.e8_1;
  this.g8_1 = null;
  this.h8_1 = 0;
}
protoOf(DelimitedRangesSequence$iterator$1).i = function () {
  if (this.d8_1 === -1) {
    calcNext(this);
  }
  if (this.d8_1 === 0)
    throw NoSuchElementException_init_$Create$();
  var tmp = this.g8_1;
  var result = tmp instanceof IntRange ? tmp : THROW_CCE();
  this.g8_1 = null;
  this.d8_1 = -1;
  return result;
};
protoOf(DelimitedRangesSequence$iterator$1).h = function () {
  if (this.d8_1 === -1) {
    calcNext(this);
  }
  return this.d8_1 === 1;
};
function DelimitedRangesSequence(input, startIndex, limit, getNextMatch) {
  this.j8_1 = input;
  this.k8_1 = startIndex;
  this.l8_1 = limit;
  this.m8_1 = getNextMatch;
}
protoOf(DelimitedRangesSequence).g = function () {
  return new DelimitedRangesSequence$iterator$1(this);
};
function findAnyOf(_this__u8e3s4, strings, startIndex, ignoreCase, last) {
  if (!ignoreCase && strings.j() === 1) {
    var string = single(strings);
    var index = !last ? indexOf_0(_this__u8e3s4, string, startIndex) : lastIndexOf(_this__u8e3s4, string, startIndex);
    return index < 0 ? null : to(index, string);
  }
  var indices = !last ? numberRangeToNumber(coerceAtLeast(startIndex, 0), charSequenceLength(_this__u8e3s4)) : downTo(coerceAtMost(startIndex, get_lastIndex_1(_this__u8e3s4)), 0);
  if (typeof _this__u8e3s4 === 'string') {
    var inductionVariable = indices.v7_1;
    var last_0 = indices.w7_1;
    var step = indices.x7_1;
    if (step > 0 && inductionVariable <= last_0 || (step < 0 && last_0 <= inductionVariable))
      do {
        var index_0 = inductionVariable;
        inductionVariable = inductionVariable + step | 0;
        var tmp$ret$1;
        $l$block: {
          // Inline function 'kotlin.collections.firstOrNull' call
          var tmp0_iterator = strings.g();
          while (tmp0_iterator.h()) {
            var element = tmp0_iterator.i();
            // Inline function 'kotlin.text.findAnyOf.<anonymous>' call
            if (regionMatches(element, 0, _this__u8e3s4, index_0, element.length, ignoreCase)) {
              tmp$ret$1 = element;
              break $l$block;
            }
          }
          tmp$ret$1 = null;
        }
        var matchingString = tmp$ret$1;
        if (!(matchingString == null))
          return to(index_0, matchingString);
      }
       while (!(index_0 === last_0));
  } else {
    var inductionVariable_0 = indices.v7_1;
    var last_1 = indices.w7_1;
    var step_0 = indices.x7_1;
    if (step_0 > 0 && inductionVariable_0 <= last_1 || (step_0 < 0 && last_1 <= inductionVariable_0))
      do {
        var index_1 = inductionVariable_0;
        inductionVariable_0 = inductionVariable_0 + step_0 | 0;
        var tmp$ret$3;
        $l$block_0: {
          // Inline function 'kotlin.collections.firstOrNull' call
          var tmp0_iterator_0 = strings.g();
          while (tmp0_iterator_0.h()) {
            var element_0 = tmp0_iterator_0.i();
            // Inline function 'kotlin.text.findAnyOf.<anonymous>' call
            if (regionMatchesImpl(element_0, 0, _this__u8e3s4, index_1, element_0.length, ignoreCase)) {
              tmp$ret$3 = element_0;
              break $l$block_0;
            }
          }
          tmp$ret$3 = null;
        }
        var matchingString_0 = tmp$ret$3;
        if (!(matchingString_0 == null))
          return to(index_1, matchingString_0);
      }
       while (!(index_1 === last_1));
  }
  return null;
}
function regionMatchesImpl(_this__u8e3s4, thisOffset, other, otherOffset, length, ignoreCase) {
  if (otherOffset < 0 || thisOffset < 0 || thisOffset > (charSequenceLength(_this__u8e3s4) - length | 0) || otherOffset > (charSequenceLength(other) - length | 0)) {
    return false;
  }
  var inductionVariable = 0;
  if (inductionVariable < length)
    do {
      var index = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      if (!equals_0(charSequenceGet(_this__u8e3s4, thisOffset + index | 0), charSequenceGet(other, otherOffset + index | 0), ignoreCase))
        return false;
    }
     while (inductionVariable < length);
  return true;
}
function get_lastIndex_1(_this__u8e3s4) {
  return charSequenceLength(_this__u8e3s4) - 1 | 0;
}
function lastIndexOf(_this__u8e3s4, string, startIndex, ignoreCase) {
  startIndex = startIndex === VOID ? get_lastIndex_1(_this__u8e3s4) : startIndex;
  ignoreCase = ignoreCase === VOID ? false : ignoreCase;
  var tmp;
  var tmp_0;
  if (ignoreCase) {
    tmp_0 = true;
  } else {
    tmp_0 = !(typeof _this__u8e3s4 === 'string');
  }
  if (tmp_0) {
    tmp = indexOf_1(_this__u8e3s4, string, startIndex, 0, ignoreCase, true);
  } else {
    // Inline function 'kotlin.text.nativeLastIndexOf' call
    // Inline function 'kotlin.js.asDynamic' call
    tmp = _this__u8e3s4.lastIndexOf(string, startIndex);
  }
  return tmp;
}
function iterator$1($this_iterator) {
  this.o8_1 = $this_iterator;
  CharIterator.call(this);
  this.n8_1 = 0;
}
protoOf(iterator$1).m7 = function () {
  var tmp1 = this.n8_1;
  this.n8_1 = tmp1 + 1 | 0;
  return charSequenceGet(this.o8_1, tmp1);
};
protoOf(iterator$1).h = function () {
  return this.n8_1 < charSequenceLength(this.o8_1);
};
function rangesDelimitedBy$lambda($delimitersList, $ignoreCase) {
  return function ($this$$receiver, currentIndex) {
    var tmp0_safe_receiver = findAnyOf($this$$receiver, $delimitersList, currentIndex, $ignoreCase, false);
    var tmp;
    if (tmp0_safe_receiver == null) {
      tmp = null;
    } else {
      // Inline function 'kotlin.let' call
      // Inline function 'kotlin.contracts.contract' call
      // Inline function 'kotlin.text.rangesDelimitedBy.<anonymous>.<anonymous>' call
      tmp = to(tmp0_safe_receiver.d7_1, tmp0_safe_receiver.e7_1.length);
    }
    return tmp;
  };
}
function Pair(first, second) {
  this.d7_1 = first;
  this.e7_1 = second;
}
protoOf(Pair).toString = function () {
  return '(' + toString_0(this.d7_1) + ', ' + toString_0(this.e7_1) + ')';
};
protoOf(Pair).f7 = function () {
  return this.d7_1;
};
protoOf(Pair).g7 = function () {
  return this.e7_1;
};
protoOf(Pair).hashCode = function () {
  var result = this.d7_1 == null ? 0 : hashCode(this.d7_1);
  result = imul_0(result, 31) + (this.e7_1 == null ? 0 : hashCode(this.e7_1)) | 0;
  return result;
};
protoOf(Pair).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof Pair))
    return false;
  var tmp0_other_with_cast = other instanceof Pair ? other : THROW_CCE();
  if (!equals(this.d7_1, tmp0_other_with_cast.d7_1))
    return false;
  if (!equals(this.e7_1, tmp0_other_with_cast.e7_1))
    return false;
  return true;
};
function to(_this__u8e3s4, that) {
  return new Pair(_this__u8e3s4, that);
}
function Triple(first, second, third) {
  this.p8_1 = first;
  this.q8_1 = second;
  this.r8_1 = third;
}
protoOf(Triple).toString = function () {
  return '(' + toString_0(this.p8_1) + ', ' + toString_0(this.q8_1) + ', ' + toString_0(this.r8_1) + ')';
};
protoOf(Triple).hashCode = function () {
  var result = this.p8_1 == null ? 0 : hashCode(this.p8_1);
  result = imul_0(result, 31) + (this.q8_1 == null ? 0 : hashCode(this.q8_1)) | 0;
  result = imul_0(result, 31) + (this.r8_1 == null ? 0 : hashCode(this.r8_1)) | 0;
  return result;
};
protoOf(Triple).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof Triple))
    return false;
  var tmp0_other_with_cast = other instanceof Triple ? other : THROW_CCE();
  if (!equals(this.p8_1, tmp0_other_with_cast.p8_1))
    return false;
  if (!equals(this.q8_1, tmp0_other_with_cast.q8_1))
    return false;
  if (!equals(this.r8_1, tmp0_other_with_cast.r8_1))
    return false;
  return true;
};
function _UShort___init__impl__jigrne(data) {
  return data;
}
function _UShort___get_data__impl__g0245($this) {
  return $this;
}
function item($this, f) {
  return '{"name":' + ChartJson_instance.y8(f.s8_1) + ',"bad":' + f.t8_1.equals(Nature_XAU_getInstance()) + ',"meaning":' + ChartJson_instance.y8(f.u8_1) + '}';
}
function valid($this, y, from, n) {
  return (1901 <= y ? y <= 2099 : false) && (1901 <= from ? from <= 2099 : false) && (1 <= n ? n <= 30 : false) && ((from + n | 0) - 1 | 0) <= 2099 && from > y;
}
function AgeTools() {
}
protoOf(AgeTools).z8 = function (birthLunarYear, from, n) {
  if (!valid(this, birthLunarYear, from, n))
    return '{"error":"N\u0103m sinh ho\u1EB7c kho\u1EA3ng n\u0103m kh\xF4ng h\u1EE3p l\u1EC7"}';
  // Inline function 'kotlin.collections.map' call
  var this_0 = until(from, from + n | 0);
  // Inline function 'kotlin.collections.mapTo' call
  var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
  var inductionVariable = this_0.v7_1;
  var last = this_0.w7_1;
  if (inductionVariable <= last)
    do {
      var item_0 = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      // Inline function 'com.tuvi.core.AgeTools.lamNhaJson.<anonymous>' call
      var y = item_0;
      var age = YearlyFortune_getInstance().n9(birthLunarYear, y);
      var kl = YearlyFortune_getInstance().o9(age);
      var ho = YearlyFortune_getInstance().p9(age);
      var tt = YearlyFortune_getInstance().q9(birthLunarYear, y);
      var tmp$ret$0;
      $l$block_0: {
        // Inline function 'kotlin.collections.none' call
        var this_1 = listOf_0([kl, ho, tt]);
        var tmp;
        if (isInterface(this_1, Collection)) {
          tmp = this_1.l();
        } else {
          tmp = false;
        }
        if (tmp) {
          tmp$ret$0 = true;
          break $l$block_0;
        }
        var tmp0_iterator = this_1.g();
        while (tmp0_iterator.h()) {
          var element = tmp0_iterator.i();
          // Inline function 'com.tuvi.core.AgeTools.lamNhaJson.<anonymous>.<anonymous>' call
          if (element.t8_1.equals(Nature_XAU_getInstance())) {
            tmp$ret$0 = false;
            break $l$block_0;
          }
        }
        tmp$ret$0 = true;
      }
      var ok = tmp$ret$0;
      var tmp$ret$2 = '{"year":' + y + ',"canChi":' + ChartJson_instance.y8(CanChi_getInstance().v9(y)) + ',"age":' + age + ',"ok":' + ok + ',"kimLau":' + item(AgeTools_instance, kl) + ',"hoangOc":' + item(AgeTools_instance, ho) + ',"tamTai":' + item(AgeTools_instance, tt) + '}';
      destination.e(tmp$ret$2);
    }
     while (!(item_0 === last));
  var rows = destination;
  return '{"birth":' + birthLunarYear + ',"birthName":' + ChartJson_instance.y8(CanChi_getInstance().v9(birthLunarYear)) + ',"years":' + joinToString_0(rows, ',', '[', ']') + '}';
};
protoOf(AgeTools).w9 = function (birthLunarYear, gender, from, n) {
  var tmp;
  switch (gender) {
    case 'NAM':
      tmp = Gender_NAM_getInstance();
      break;
    case 'NU':
      tmp = Gender_NU_getInstance();
      break;
    default:
      return '{"error":"Gi\u1EDBi t\xEDnh kh\xF4ng h\u1EE3p l\u1EC7"}';
  }
  var g = tmp;
  if (!valid(this, birthLunarYear, from, n))
    return '{"error":"N\u0103m sinh ho\u1EB7c kho\u1EA3ng n\u0103m kh\xF4ng h\u1EE3p l\u1EC7"}';
  // Inline function 'kotlin.collections.map' call
  var this_0 = until(from, from + n | 0);
  // Inline function 'kotlin.collections.mapTo' call
  var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
  var inductionVariable = this_0.v7_1;
  var last = this_0.w7_1;
  if (inductionVariable <= last)
    do {
      var item_0 = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      // Inline function 'com.tuvi.core.AgeTools.cuoiJson.<anonymous>' call
      var y = item_0;
      var age = YearlyFortune_getInstance().n9(birthLunarYear, y);
      var kl = YearlyFortune_getInstance().o9(age);
      var tt = YearlyFortune_getInstance().q9(birthLunarYear, y);
      var ok = !tt.t8_1.equals(Nature_XAU_getInstance()) && (g.equals(Gender_NAM_getInstance()) || !kl.t8_1.equals(Nature_XAU_getInstance()));
      var tmp$ret$0 = '{"year":' + y + ',"canChi":' + ChartJson_instance.y8(CanChi_getInstance().v9(y)) + ',"age":' + age + ',"ok":' + ok + (g.equals(Gender_NU_getInstance()) ? ',"kimLau":' + item(AgeTools_instance, kl) : '') + (',"tamTai":' + item(AgeTools_instance, tt) + '}');
      destination.e(tmp$ret$0);
    }
     while (!(item_0 === last));
  var rows = destination;
  return '{"birth":' + birthLunarYear + ',"birthName":' + ChartJson_instance.y8(CanChi_getInstance().v9(birthLunarYear)) + ',"gender":' + ChartJson_instance.y8(gender) + ',"years":' + joinToString_0(rows, ',', '[', ']') + '}';
};
var AgeTools_instance;
function AgeTools_getInstance() {
  return AgeTools_instance;
}
function DayInfo(solar, lunar, weekday, dayCanChi, monthCanChi, yearCanChi, solarTermStart, solarTerm, hoangDao, dayGod, goodHours, hyThan, taiThan, truc, dayChi) {
  this.x9_1 = solar;
  this.y9_1 = lunar;
  this.z9_1 = weekday;
  this.aa_1 = dayCanChi;
  this.ba_1 = monthCanChi;
  this.ca_1 = yearCanChi;
  this.da_1 = solarTermStart;
  this.ea_1 = solarTerm;
  this.fa_1 = hoangDao;
  this.ga_1 = dayGod;
  this.ha_1 = goodHours;
  this.ia_1 = hyThan;
  this.ja_1 = taiThan;
  this.ka_1 = truc;
  this.la_1 = dayChi;
}
protoOf(DayInfo).toString = function () {
  return 'DayInfo(solar=' + this.x9_1.toString() + ', lunar=' + this.y9_1.toString() + ', weekday=' + this.z9_1 + ', dayCanChi=' + this.aa_1 + ', monthCanChi=' + this.ba_1 + ', yearCanChi=' + this.ca_1 + ', solarTermStart=' + this.da_1 + ', solarTerm=' + this.ea_1 + ', hoangDao=' + this.fa_1 + ', dayGod=' + this.ga_1 + ', goodHours=' + toString_1(this.ha_1) + ', hyThan=' + this.ia_1 + ', taiThan=' + this.ja_1 + ', truc=' + this.ka_1 + ', dayChi=' + this.la_1 + ')';
};
protoOf(DayInfo).hashCode = function () {
  var result = this.x9_1.hashCode();
  result = imul_0(result, 31) + this.y9_1.hashCode() | 0;
  result = imul_0(result, 31) + this.z9_1 | 0;
  result = imul_0(result, 31) + getStringHashCode(this.aa_1) | 0;
  result = imul_0(result, 31) + getStringHashCode(this.ba_1) | 0;
  result = imul_0(result, 31) + getStringHashCode(this.ca_1) | 0;
  result = imul_0(result, 31) + (this.da_1 == null ? 0 : getStringHashCode(this.da_1)) | 0;
  result = imul_0(result, 31) + getStringHashCode(this.ea_1) | 0;
  result = imul_0(result, 31) + getBooleanHashCode(this.fa_1) | 0;
  result = imul_0(result, 31) + getStringHashCode(this.ga_1) | 0;
  result = imul_0(result, 31) + hashCode(this.ha_1) | 0;
  result = imul_0(result, 31) + getStringHashCode(this.ia_1) | 0;
  result = imul_0(result, 31) + getStringHashCode(this.ja_1) | 0;
  result = imul_0(result, 31) + getStringHashCode(this.ka_1) | 0;
  result = imul_0(result, 31) + this.la_1 | 0;
  return result;
};
protoOf(DayInfo).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof DayInfo))
    return false;
  var tmp0_other_with_cast = other instanceof DayInfo ? other : THROW_CCE();
  if (!this.x9_1.equals(tmp0_other_with_cast.x9_1))
    return false;
  if (!this.y9_1.equals(tmp0_other_with_cast.y9_1))
    return false;
  if (!(this.z9_1 === tmp0_other_with_cast.z9_1))
    return false;
  if (!(this.aa_1 === tmp0_other_with_cast.aa_1))
    return false;
  if (!(this.ba_1 === tmp0_other_with_cast.ba_1))
    return false;
  if (!(this.ca_1 === tmp0_other_with_cast.ca_1))
    return false;
  if (!(this.da_1 == tmp0_other_with_cast.da_1))
    return false;
  if (!(this.ea_1 === tmp0_other_with_cast.ea_1))
    return false;
  if (!(this.fa_1 === tmp0_other_with_cast.fa_1))
    return false;
  if (!(this.ga_1 === tmp0_other_with_cast.ga_1))
    return false;
  if (!equals(this.ha_1, tmp0_other_with_cast.ha_1))
    return false;
  if (!(this.ia_1 === tmp0_other_with_cast.ia_1))
    return false;
  if (!(this.ja_1 === tmp0_other_with_cast.ja_1))
    return false;
  if (!(this.ka_1 === tmp0_other_with_cast.ka_1))
    return false;
  if (!(this.la_1 === tmp0_other_with_cast.la_1))
    return false;
  return true;
};
function Almanac() {
  Almanac_instance = this;
  this.ma_1 = listOf_0(['Th\u1EE9 Hai', 'Th\u1EE9 Ba', 'Th\u1EE9 T\u01B0', 'Th\u1EE9 N\u0103m', 'Th\u1EE9 S\xE1u', 'Th\u1EE9 B\u1EA3y', 'Ch\u1EE7 Nh\u1EADt']);
  this.na_1 = listOf_0(['Xu\xE2n Ph\xE2n', 'Thanh Minh', 'C\u1ED1c V\u0169', 'L\u1EADp H\u1EA1', 'Ti\u1EC3u M\xE3n', 'Mang Ch\u1EE7ng', 'H\u1EA1 Ch\xED', 'Ti\u1EC3u Th\u1EED', '\u0110\u1EA1i Th\u1EED', 'L\u1EADp Thu', 'X\u1EED Th\u1EED', 'B\u1EA1ch L\u1ED9', 'Thu Ph\xE2n', 'H\xE0n L\u1ED9', 'S\u01B0\u01A1ng Gi\xE1ng', 'L\u1EADp \u0110\xF4ng', 'Ti\u1EC3u Tuy\u1EBFt', '\u0110\u1EA1i Tuy\u1EBFt', '\u0110\xF4ng Ch\xED', 'Ti\u1EC3u H\xE0n', '\u0110\u1EA1i H\xE0n', 'L\u1EADp Xu\xE2n', 'V\u0169 Th\u1EE7y', 'Kinh Tr\u1EADp']);
  this.oa_1 = listOf_0(['110100101100', '001101001011', '110011010010', '101100110100', '001011001101', '010010110011']);
  this.pa_1 = listOf_0([to('Thanh Long', true), to('Minh \u0110\u01B0\u1EDDng', true), to('Thi\xEAn H\xECnh', false), to('Chu T\u01B0\u1EDBc', false), to('Kim Qu\u1EF9', true), to('Kim \u0110\u01B0\u1EDDng', true), to('B\u1EA1ch H\u1ED5', false), to('Ng\u1ECDc \u0110\u01B0\u1EDDng', true), to('Thi\xEAn Lao', false), to('Huy\u1EC1n V\u0169', false), to('T\u01B0 M\u1EC7nh', true), to('C\xE2u Tr\u1EADn', false)]);
  this.qa_1 = listOf_0(['\u0110\xF4ng B\u1EAFc', 'T\xE2y B\u1EAFc', 'T\xE2y Nam', 'Ch\xEDnh Nam', '\u0110\xF4ng Nam', '\u0110\xF4ng B\u1EAFc', 'T\xE2y B\u1EAFc', 'T\xE2y Nam', 'Ch\xEDnh Nam', '\u0110\xF4ng Nam']);
  this.ra_1 = listOf_0(['\u0110\xF4ng Nam', '\u0110\xF4ng Nam', 'Ch\xEDnh \u0110\xF4ng', 'Ch\xEDnh \u0110\xF4ng', 'Ch\xEDnh B\u1EAFc', 'Ch\xEDnh Nam', 'T\xE2y Nam', 'T\xE2y Nam', 'Ch\xEDnh T\xE2y', 'T\xE2y B\u1EAFc']);
  this.sa_1 = listOf_0(['Ki\u1EBFn', 'Tr\u1EEB', 'M\xE3n', 'B\xECnh', '\u0110\u1ECBnh', 'Ch\u1EA5p', 'Ph\xE1', 'Nguy', 'Th\xE0nh', 'Thu', 'Khai', 'B\u1EBF']);
  this.ta_1 = mapOf([to('Ki\u1EBFn', to('Xu\u1EA5t h\xE0nh, khai tr\u01B0\u01A1ng, c\u01B0\u1EDBi h\u1ECFi, nh\u1EADm ch\u1EE9c', '\u0110\u1ED9ng th\u1ED5, \u0111\xE0o gi\u1EBFng, an t\xE1ng')), to('Tr\u1EEB', to('D\u1ECDn d\u1EB9p, ch\u1EEFa b\u1EC7nh, c\xFAng gi\u1EA3i h\u1EA1n, b\u1ECF th\xF3i x\u1EA5u', 'C\u01B0\u1EDBi h\u1ECFi, khai tr\u01B0\u01A1ng, \u0111i xa')), to('M\xE3n', to('C\u1EA7u t\xE0i, c\xFAng t\u1EBF, m\u1EDF kho, nh\u1EADp h\xE0ng', 'Ki\u1EC7n t\u1EE5ng, nh\u1EADm ch\u1EE9c, ch\u1EEFa b\u1EC7nh')), to('B\xECnh', to('Vi\u1EC7c th\u01B0\u1EDDng ng\xE0y, giao d\u1ECBch nh\u1ECF, s\u1EEDa sang', 'Vi\u1EC7c tr\u1ECDng \u0111\u1EA1i c\u1EA7n ch\u1ECDn ng\xE0y kh\xE1c')), to('\u0110\u1ECBnh', to('C\u01B0\u1EDBi h\u1ECFi, k\xFD k\u1EBFt, nh\u1EADp h\u1ECDc, mua b\xE1n', 'Ki\u1EC7n t\u1EE5ng, xu\u1EA5t h\xE0nh xa')), to('Ch\u1EA5p', to('X\xE2y d\u1EF1ng, tr\u1ED3ng c\xE2y, tuy\u1EC3n ng\u01B0\u1EDDi, s\u1EEDa nh\xE0', 'Xu\u1EA5t h\xE0nh, d\u1EDDi nh\xE0, m\u1EDF kho')), to('Ph\xE1', to('Ph\xE1 d\u1EE1 nh\xE0 c\u0169, d\u1ECDn b\u1ECF \u0111\u1ED3 h\u1ECFng', 'C\u01B0\u1EDBi h\u1ECFi, khai tr\u01B0\u01A1ng, k\xFD k\u1EBFt, vi\u1EC7c l\u1EDBn')), to('Nguy', to('C\xFAng l\u1EC5, c\u1EA7u an, l\xE0m vi\u1EC7c thi\u1EC7n', 'Leo cao, \u0111i s\xF4ng n\u01B0\u1EDBc, vi\u1EC7c m\u1EA1o hi\u1EC3m')), to('Th\xE0nh', to('Khai tr\u01B0\u01A1ng, c\u01B0\u1EDBi h\u1ECFi, nh\u1EADp tr\u1EA1ch, k\xFD k\u1EBFt', 'Ki\u1EC7n t\u1EE5ng, tranh ch\u1EA5p')), to('Thu', to('Thu ho\u1EA1ch, thu n\u1EE3, nh\u1EADp h\xE0ng, c\u1EA5t gi\u1EEF', 'Khai tr\u01B0\u01A1ng, an t\xE1ng, \u0111i xa')), to('Khai', to('Khai tr\u01B0\u01A1ng, nh\u1EADm ch\u1EE9c, c\u01B0\u1EDBi h\u1ECFi, x\xE2y d\u1EF1ng', 'An t\xE1ng, ch\u1EB7t c\xE2y')), to('B\u1EBF', to('\u0110\u1EAFp \u0111\xEA, l\u1EA5p h\u1ED1, s\u1EEDa t\u01B0\u1EDDng, vi\u1EC7c k\u1EBFt th\xFAc', 'Khai tr\u01B0\u01A1ng, xu\u1EA5t h\xE0nh, nh\u1EADm ch\u1EE9c'))]);
}
protoOf(Almanac).ua = function (term) {
  return (2 + (CanChi_getInstance().va(term - 21 | 0, 24) / 2 | 0) | 0) % 12 | 0;
};
protoOf(Almanac).wa = function (jd) {
  // Inline function 'kotlin.mod' call
  // Inline function 'kotlin.math.floor' call
  var x = LunarCalendar_instance.za(jd) / 15.0;
  var tmp$ret$0 = Math.floor(x);
  var r = numberToInt(tmp$ret$0) % 24 | 0;
  return r + (24 & ((r ^ 24) & (r | (-r | 0))) >> 31) | 0;
};
protoOf(Almanac).ab = function (date) {
  var jd = LunarCalendar_instance.eb(date.bb_1, date.cb_1, date.db_1);
  var lunar = LunarCalendar_instance.fb(date);
  var dayCan = CanChi_getInstance().gb(jd);
  var dayChi = CanChi_getInstance().hb(jd);
  var term = this.wa(jd);
  var termStarted = !(term === this.wa(jd - 1 | 0));
  var thanhLong = imul_0((lunar.jb_1 - 1 | 0) % 6 | 0, 2);
  var god = this.pa_1.k(CanChi_getInstance().mb(dayChi - thanhLong | 0));
  var tmp = jd % 7 | 0;
  var tmp_0 = CanChi_getInstance().nb(dayCan, dayChi);
  var tmp_1 = CanChi_getInstance().nb(CanChi_getInstance().ob(lunar.kb_1, lunar.jb_1), CanChi_getInstance().pb(lunar.jb_1));
  var tmp_2 = CanChi_getInstance().v9(lunar.kb_1);
  var tmp_3 = termStarted ? this.na_1.k(term) : null;
  var tmp_4 = this.na_1.k(term);
  // Inline function 'kotlin.collections.map' call
  // Inline function 'kotlin.collections.filter' call
  // Inline function 'kotlin.collections.filterTo' call
  var this_0 = withIndex(this.oa_1.k(dayChi % 6 | 0));
  var destination = ArrayList_init_$Create$();
  var tmp0_iterator = this_0.g();
  while (tmp0_iterator.h()) {
    var element = tmp0_iterator.i();
    // Inline function 'com.tuvi.core.Almanac.dayInfo.<anonymous>' call
    if (equals(element.y6_1, new Char(_Char___init__impl__6a9atx(49)))) {
      destination.e(element);
    }
  }
  // Inline function 'kotlin.collections.mapTo' call
  var destination_0 = ArrayList_init_$Create$_0(collectionSizeOrDefault(destination, 10));
  var tmp0_iterator_0 = destination.g();
  while (tmp0_iterator_0.h()) {
    var item = tmp0_iterator_0.i();
    // Inline function 'com.tuvi.core.Almanac.dayInfo.<anonymous>' call
    var tmp$ret$3 = item.x6_1;
    destination_0.e(tmp$ret$3);
  }
  return new DayInfo(date, lunar, tmp, tmp_0, tmp_1, tmp_2, tmp_3, tmp_4, god.e7_1, god.d7_1, destination_0, this.qa_1.k(dayCan), this.ra_1.k(dayCan), this.sa_1.k(CanChi_getInstance().mb(dayChi - this.ua(term) | 0)), dayChi);
};
protoOf(Almanac).qb = function (month, year) {
  switch (month) {
    case 2:
      return (year % 4 | 0) === 0 && (!((year % 100 | 0) === 0) || (year % 400 | 0) === 0) ? 29 : 28;
    case 4:
    case 6:
    case 9:
    case 11:
      return 30;
    default:
      return 31;
  }
};
var Almanac_instance;
function Almanac_getInstance() {
  if (Almanac_instance == null)
    new Almanac();
  return Almanac_instance;
}
var Element_KIM_instance;
var Element_THUY_instance;
var Element_MOC_instance;
var Element_HOA_instance;
var Element_THO_instance;
function values() {
  return [Element_KIM_getInstance(), Element_THUY_getInstance(), Element_MOC_getInstance(), Element_HOA_getInstance(), Element_THO_getInstance()];
}
function get_entries() {
  if ($ENTRIES == null)
    $ENTRIES = enumEntries(values());
  return $ENTRIES;
}
var Element_entriesInitialized;
function Element_initEntries() {
  if (Element_entriesInitialized)
    return Unit_instance;
  Element_entriesInitialized = true;
  Element_KIM_instance = new Element('KIM', 0, 'Kim');
  Element_THUY_instance = new Element('THUY', 1, 'Th\u1EE7y');
  Element_MOC_instance = new Element('MOC', 2, 'M\u1ED9c');
  Element_HOA_instance = new Element('HOA', 3, 'H\u1ECFa');
  Element_THO_instance = new Element('THO', 4, 'Th\u1ED5');
}
var $ENTRIES;
function Element(name, ordinal, label) {
  Enum.call(this, name, ordinal);
  this.tb_1 = label;
}
protoOf(Element).ub = function (other) {
  var tmp;
  switch (this.p1_1) {
    case 0:
      tmp = Element_THUY_getInstance();
      break;
    case 1:
      tmp = Element_MOC_getInstance();
      break;
    case 2:
      tmp = Element_HOA_getInstance();
      break;
    case 3:
      tmp = Element_THO_getInstance();
      break;
    case 4:
      tmp = Element_KIM_getInstance();
      break;
    default:
      noWhenBranchMatchedException();
      break;
  }
  return other.equals(tmp);
};
protoOf(Element).vb = function (other) {
  var tmp;
  switch (this.p1_1) {
    case 0:
      tmp = Element_MOC_getInstance();
      break;
    case 2:
      tmp = Element_THO_getInstance();
      break;
    case 4:
      tmp = Element_THUY_getInstance();
      break;
    case 1:
      tmp = Element_HOA_getInstance();
      break;
    case 3:
      tmp = Element_KIM_getInstance();
      break;
    default:
      noWhenBranchMatchedException();
      break;
  }
  return other.equals(tmp);
};
function NapAm(name, element) {
  this.wb_1 = name;
  this.xb_1 = element;
}
protoOf(NapAm).toString = function () {
  return 'NapAm(name=' + this.wb_1 + ', element=' + this.xb_1.toString() + ')';
};
protoOf(NapAm).hashCode = function () {
  var result = getStringHashCode(this.wb_1);
  result = imul_0(result, 31) + this.xb_1.hashCode() | 0;
  return result;
};
protoOf(NapAm).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof NapAm))
    return false;
  var tmp0_other_with_cast = other instanceof NapAm ? other : THROW_CCE();
  if (!(this.wb_1 === tmp0_other_with_cast.wb_1))
    return false;
  if (!this.xb_1.equals(tmp0_other_with_cast.xb_1))
    return false;
  return true;
};
function CanChi() {
  CanChi_instance = this;
  this.r9_1 = listOf_0(['Gi\xE1p', '\u1EA4t', 'B\xEDnh', '\u0110inh', 'M\u1EADu', 'K\u1EF7', 'Canh', 'T\xE2n', 'Nh\xE2m', 'Qu\xFD']);
  this.s9_1 = listOf_0(['T\xFD', 'S\u1EEDu', 'D\u1EA7n', 'M\xE3o', 'Th\xECn', 'T\u1EF5', 'Ng\u1ECD', 'M\xF9i', 'Th\xE2n', 'D\u1EADu', 'Tu\u1EA5t', 'H\u1EE3i']);
  this.t9_1 = listOf_0(['23h\u20131h', '1h\u20133h', '3h\u20135h', '5h\u20137h', '7h\u20139h', '9h\u201311h', '11h\u201313h', '13h\u201315h', '15h\u201317h', '17h\u201319h', '19h\u201321h', '21h\u201323h']);
  this.u9_1 = listOf_0([new NapAm('H\u1EA3i Trung Kim', Element_KIM_getInstance()), new NapAm('L\u01B0 Trung H\u1ECFa', Element_HOA_getInstance()), new NapAm('\u0110\u1EA1i L\xE2m M\u1ED9c', Element_MOC_getInstance()), new NapAm('L\u1ED9 B\xE0ng Th\u1ED5', Element_THO_getInstance()), new NapAm('Ki\u1EBFm Phong Kim', Element_KIM_getInstance()), new NapAm('S\u01A1n \u0110\u1EA7u H\u1ECFa', Element_HOA_getInstance()), new NapAm('Gi\u1EA3n H\u1EA1 Th\u1EE7y', Element_THUY_getInstance()), new NapAm('Th\xE0nh \u0110\u1EA7u Th\u1ED5', Element_THO_getInstance()), new NapAm('B\u1EA1ch L\u1EA1p Kim', Element_KIM_getInstance()), new NapAm('D\u01B0\u01A1ng Li\u1EC5u M\u1ED9c', Element_MOC_getInstance()), new NapAm('Tuy\u1EC1n Trung Th\u1EE7y', Element_THUY_getInstance()), new NapAm('\u1ED0c Th\u01B0\u1EE3ng Th\u1ED5', Element_THO_getInstance()), new NapAm('T\xEDch L\u1ECBch H\u1ECFa', Element_HOA_getInstance()), new NapAm('T\xF9ng B\xE1ch M\u1ED9c', Element_MOC_getInstance()), new NapAm('Tr\u01B0\u1EDDng L\u01B0u Th\u1EE7y', Element_THUY_getInstance()), new NapAm('Sa Trung Kim', Element_KIM_getInstance()), new NapAm('S\u01A1n H\u1EA1 H\u1ECFa', Element_HOA_getInstance()), new NapAm('B\xECnh \u0110\u1ECBa M\u1ED9c', Element_MOC_getInstance()), new NapAm('B\xEDch Th\u01B0\u1EE3ng Th\u1ED5', Element_THO_getInstance()), new NapAm('Kim B\u1EA1ch Kim', Element_KIM_getInstance()), new NapAm('Ph\xFA \u0110\u0103ng H\u1ECFa', Element_HOA_getInstance()), new NapAm('Thi\xEAn H\xE0 Th\u1EE7y', Element_THUY_getInstance()), new NapAm('\u0110\u1EA1i Tr\u1EA1ch Th\u1ED5', Element_THO_getInstance()), new NapAm('Thoa Xuy\u1EBFn Kim', Element_KIM_getInstance()), new NapAm('Tang \u0110\u1ED1 M\u1ED9c', Element_MOC_getInstance()), new NapAm('\u0110\u1EA1i Kh\xEA Th\u1EE7y', Element_THUY_getInstance()), new NapAm('Sa Trung Th\u1ED5', Element_THO_getInstance()), new NapAm('Thi\xEAn Th\u01B0\u1EE3ng H\u1ECFa', Element_HOA_getInstance()), new NapAm('Th\u1EA1ch L\u1EF1u M\u1ED9c', Element_MOC_getInstance()), new NapAm('\u0110\u1EA1i H\u1EA3i Th\u1EE7y', Element_THUY_getInstance())]);
}
protoOf(CanChi).va = function (a, n) {
  return ((a % n | 0) + n | 0) % n | 0;
};
protoOf(CanChi).mb = function (a, n, $super) {
  n = n === VOID ? 12 : n;
  return $super === VOID ? this.va(a, n) : $super.va.call(this, a, n);
};
protoOf(CanChi).nb = function (can, chi) {
  return this.r9_1.k(can) + ' ' + this.s9_1.k(chi);
};
protoOf(CanChi).yb = function (year) {
  return this.va(year + 6 | 0, 10);
};
protoOf(CanChi).zb = function (year) {
  return this.va(year + 8 | 0, 12);
};
protoOf(CanChi).v9 = function (year) {
  return this.nb(this.yb(year), this.zb(year));
};
protoOf(CanChi).ob = function (lunarYear, month) {
  return this.va((imul_0(lunarYear, 12) + month | 0) + 3 | 0, 10);
};
protoOf(CanChi).pb = function (month) {
  return this.va(month + 1 | 0, 12);
};
protoOf(CanChi).gb = function (jd) {
  return this.va(jd + 9 | 0, 10);
};
protoOf(CanChi).hb = function (jd) {
  return this.va(jd + 1 | 0, 12);
};
protoOf(CanChi).ac = function (dayCan, hourChi) {
  return this.va(imul_0(dayCan % 5 | 0, 2) + hourChi | 0, 10);
};
protoOf(CanChi).bc = function (can) {
  return (can % 2 | 0) === 0;
};
protoOf(CanChi).cc = function (can, chi) {
  // Inline function 'kotlin.require' call
  // Inline function 'kotlin.contracts.contract' call
  if (!((can % 2 | 0) === (chi % 2 | 0))) {
    // Inline function 'com.tuvi.core.CanChi.napAm.<anonymous>' call
    var message = 'Can v\xE0 Chi ph\u1EA3i c\xF9ng \xE2m d\u01B0\u01A1ng';
    throw IllegalArgumentException_init_$Create$_0(toString_1(message));
  }
  return this.u9_1.k(this.va(imul_0(6, can) - imul_0(5, chi) | 0, 60) / 2 | 0);
};
var CanChi_instance;
function CanChi_getInstance() {
  if (CanChi_instance == null)
    new CanChi();
  return CanChi_instance;
}
function Element_KIM_getInstance() {
  Element_initEntries();
  return Element_KIM_instance;
}
function Element_THUY_getInstance() {
  Element_initEntries();
  return Element_THUY_instance;
}
function Element_MOC_getInstance() {
  Element_initEntries();
  return Element_MOC_instance;
}
function Element_HOA_getInstance() {
  Element_initEntries();
  return Element_HOA_instance;
}
function Element_THO_getInstance() {
  Element_initEntries();
  return Element_THO_instance;
}
function YearAspect(name, palace, score, label) {
  this.dc_1 = name;
  this.ec_1 = palace;
  this.fc_1 = score;
  this.gc_1 = label;
}
protoOf(YearAspect).toString = function () {
  return 'YearAspect(name=' + this.dc_1 + ', palace=' + this.ec_1 + ', score=' + this.fc_1 + ', label=' + this.gc_1 + ')';
};
protoOf(YearAspect).hashCode = function () {
  var result = getStringHashCode(this.dc_1);
  result = imul_0(result, 31) + getStringHashCode(this.ec_1) | 0;
  result = imul_0(result, 31) + getNumberHashCode(this.fc_1) | 0;
  result = imul_0(result, 31) + getStringHashCode(this.gc_1) | 0;
  return result;
};
protoOf(YearAspect).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof YearAspect))
    return false;
  var tmp0_other_with_cast = other instanceof YearAspect ? other : THROW_CCE();
  if (!(this.dc_1 === tmp0_other_with_cast.dc_1))
    return false;
  if (!(this.ec_1 === tmp0_other_with_cast.ec_1))
    return false;
  if (!equals(this.fc_1, tmp0_other_with_cast.fc_1))
    return false;
  if (!(this.gc_1 === tmp0_other_with_cast.gc_1))
    return false;
  return true;
};
function ChartExtras() {
  ChartExtras_instance = this;
  this.hc_1 = listOf_0([Element_THUY_getInstance(), Element_THO_getInstance(), Element_MOC_getInstance(), Element_MOC_getInstance(), Element_THO_getInstance(), Element_HOA_getInstance(), Element_HOA_getInstance(), Element_THO_getInstance(), Element_KIM_getInstance(), Element_KIM_getInstance(), Element_THO_getInstance(), Element_THUY_getInstance()]);
  this.ic_1 = listOf_0(['G', '\u1EA4', 'B', '\u0110', 'M', 'K', 'C', 'T', 'N', 'Q']);
  this.jc_1 = mapOf([to('M\u1EC7nh', 'M\u1EC6NH'), to('Ph\u1EE5 M\u1EABu', 'PH\u1EE4'), to('Ph\xFAc \u0110\u1EE9c', 'PH\xDAC'), to('\u0110i\u1EC1n Tr\u1EA1ch', '\u0110I\u1EC0N'), to('Quan L\u1ED9c', 'QUAN'), to('N\xF4 B\u1ED9c', 'N\xD4'), to('Thi\xEAn Di', 'DI'), to('T\u1EADt \xC1ch', 'T\u1EACT'), to('T\xE0i B\u1EA1ch', 'T\xC0I'), to('T\u1EED T\u1EE9c', 'T\u1EEC'), to('Phu Th\xEA', 'PH\u1ED0I'), to('Huynh \u0110\u1EC7', 'HUYNH')]);
  this.kc_1 = setOf_0(['L. L\u1ED9c T\u1ED3n', 'L. Thi\xEAn M\xE3']);
  this.lc_1 = setOf_0(['L. K\xECnh D\u01B0\u01A1ng', 'L. \u0110\xE0 La', 'L. Tang M\xF4n', 'L. B\u1EA1ch H\u1ED5', 'L. Thi\xEAn Kh\u1ED1c', 'L. Thi\xEAn H\u01B0']);
}
protoOf(ChartExtras).mc = function (chi) {
  return this.hc_1.k(chi);
};
protoOf(ChartExtras).nc = function (p) {
  return this.ic_1.k(p.pc_1) + '.' + p.yc() + ' ' + ((p.oc_1 % 2 | 0) === 0 ? '+' : '-') + this.hc_1.k(p.oc_1).tb_1;
};
protoOf(ChartExtras).zc = function (chart, chi) {
  var tmp0_elvis_lhs = chart.wd_1;
  var tmp;
  if (tmp0_elvis_lhs == null) {
    return null;
  } else {
    tmp = tmp0_elvis_lhs;
  }
  var start = tmp;
  var name = TuViCalculator_getInstance().yd_1.k(CanChi_getInstance().mb(chi - start | 0));
  return '\u0110V.' + this.jc_1.l1(name);
};
protoOf(ChartExtras).ue = function (chart, chi) {
  var tmp$ret$3;
  $l$block_1: {
    // Inline function 'kotlin.collections.firstOrNull' call
    var tmp0_iterator = chart.td_1.g();
    while (tmp0_iterator.h()) {
      var element = tmp0_iterator.i();
      // Inline function 'com.tuvi.core.ChartExtras.monthAt.<anonymous>' call
      var tmp$ret$0;
      $l$block_0: {
        // Inline function 'kotlin.collections.any' call
        var this_0 = element.vc_1;
        var tmp;
        if (isInterface(this_0, Collection)) {
          tmp = this_0.l();
        } else {
          tmp = false;
        }
        if (tmp) {
          tmp$ret$0 = false;
          break $l$block_0;
        }
        var tmp0_iterator_0 = this_0.g();
        while (tmp0_iterator_0.h()) {
          var element_0 = tmp0_iterator_0.i();
          // Inline function 'com.tuvi.core.ChartExtras.monthAt.<anonymous>.<anonymous>' call
          if (element_0.ve_1 === '\u0110\u1EA9u Qu\xE2n') {
            tmp$ret$0 = true;
            break $l$block_0;
          }
        }
        tmp$ret$0 = false;
      }
      if (tmp$ret$0) {
        tmp$ret$3 = element;
        break $l$block_1;
      }
    }
    tmp$ret$3 = null;
  }
  var tmp0_safe_receiver = tmp$ret$3;
  var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.oc_1;
  var tmp_0;
  if (tmp1_elvis_lhs == null) {
    return null;
  } else {
    tmp_0 = tmp1_elvis_lhs;
  }
  var dq = tmp_0;
  return CanChi_getInstance().mb(chi - dq | 0) + 1 | 0;
};
protoOf(ChartExtras).ye = function (chart) {
  var tmp$ret$4;
  $l$block: {
    // Inline function 'kotlin.collections.firstOrNull' call
    // Inline function 'kotlin.collections.map' call
    var this_0 = plus(numberRangeToNumber(2, 11), listOf_0([0, 1]));
    // Inline function 'kotlin.collections.mapTo' call
    var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
    var tmp0_iterator = this_0.g();
    while (tmp0_iterator.h()) {
      var item = tmp0_iterator.i();
      // Inline function 'com.tuvi.core.ChartExtras.laiNhan.<anonymous>' call
      var tmp$ret$0 = chart.td_1.k(item);
      destination.e(tmp$ret$0);
    }
    var tmp0_iterator_0 = destination.g();
    while (tmp0_iterator_0.h()) {
      var element = tmp0_iterator_0.i();
      // Inline function 'com.tuvi.core.ChartExtras.laiNhan.<anonymous>' call
      if (element.pc_1 === chart.cd_1) {
        tmp$ret$4 = element;
        break $l$block;
      }
    }
    tmp$ret$4 = null;
  }
  return tmp$ret$4;
};
protoOf(ChartExtras).ze = function (chart) {
  var c = chart.md_1.ef_1;
  var m = chart.ld_1.xb_1;
  return c.equals(m) ? 'C\u1EE5c M\u1EC7nh b\xECnh h\xF2a' : c.ub(m) ? 'C\u1EE5c sinh M\u1EC7nh' : m.ub(c) ? 'M\u1EC7nh sinh C\u1EE5c' : c.vb(m) ? 'C\u1EE5c kh\u1EAFc M\u1EC7nh' : 'M\u1EC7nh kh\u1EAFc C\u1EE5c';
};
protoOf(ChartExtras).ff = function (chart) {
  // Inline function 'kotlin.collections.map' call
  var this_0 = listOf_0([to('C\xF4ng vi\u1EC7c', 'Quan L\u1ED9c'), to('T\xE0i l\u1ED9c', 'T\xE0i B\u1EA1ch'), to('T\xECnh c\u1EA3m', 'Phu Th\xEA'), to('S\u1EE9c kh\u1ECFe', 'T\u1EADt \xC1ch')]);
  // Inline function 'kotlin.collections.mapTo' call
  var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
  var tmp0_iterator = this_0.g();
  while (tmp0_iterator.h()) {
    var item = tmp0_iterator.i();
    // Inline function 'com.tuvi.core.ChartExtras.yearSummary.<anonymous>' call
    var name = item.f7();
    var palaceName = item.g7();
    var palace = chart.gf(palaceName);
    var tmp;
    switch (Interpretation_getInstance().of(chart, palace).if_1.p1_1) {
      case 0:
        tmp = 0.8;
        break;
      case 1:
        tmp = 0.65;
        break;
      case 2:
        tmp = 0.5;
        break;
      case 3:
        tmp = 0.32;
        break;
      default:
        noWhenBranchMatchedException();
        break;
    }
    var base = tmp;
    var score = base;
    // Inline function 'kotlin.collections.forEach' call
    var tmp0_iterator_0 = palace.pf().g();
    while (tmp0_iterator_0.h()) {
      var element = tmp0_iterator_0.i();
      // Inline function 'com.tuvi.core.ChartExtras.yearSummary.<anonymous>.<anonymous>' call
      if (ChartExtras_getInstance().kc_1.f1(element.ve_1))
        score = score + 0.1;
      if (ChartExtras_getInstance().lc_1.f1(element.ve_1))
        score = score - 0.08;
    }
    if (palace.oc_1 === chart.xd_1)
      score = score + (base >= 0.6 ? 0.05 : -0.05);
    score = coerceIn_0(score, 0.15, 0.95);
    var label = score >= 0.72 ? 'T\u1ED1t' : score >= 0.58 ? 'Kh\xE1' : score >= 0.42 ? 'V\u1EEBa' : 'L\u01B0u \xFD';
    var tmp$ret$0 = new YearAspect(name, palaceName, score, label);
    destination.e(tmp$ret$0);
  }
  return destination;
};
var ChartExtras_instance;
function ChartExtras_getInstance() {
  if (ChartExtras_instance == null)
    new ChartExtras();
  return ChartExtras_instance;
}
function key($this, k) {
  if ($this.qf_1.a() > 1) {
    $this.qf_1.n5(_Char___init__impl__6a9atx(44));
  }
  $this.qf_1.m5(ChartJson_instance.y8(k)).n5(_Char___init__impl__6a9atx(58));
}
function error($this, msg) {
  return '{"error":' + $this.y8(msg) + '}';
}
function strList($this, items) {
  return joinToString_0(items, ',', '[', ']', VOID, VOID, ChartJson$strList$lambda);
}
function Obj() {
  this.qf_1 = new StringBuilder('{');
}
protoOf(Obj).rf = function (k, v) {
  key(this, k);
  this.qf_1.m5(ChartJson_instance.y8(v));
};
protoOf(Obj).sf = function (k, v) {
  key(this, k);
  this.qf_1.e6(v);
};
protoOf(Obj).tf = function (k, v) {
  key(this, k);
  this.qf_1.d6(v);
};
protoOf(Obj).uf = function (k, json) {
  key(this, k);
  this.qf_1.m5(json);
};
protoOf(Obj).vf = function () {
  return this.qf_1.n5(_Char___init__impl__6a9atx(125)).toString();
};
function encode$item(i) {
  // Inline function 'kotlin.also' call
  var this_0 = new Obj();
  // Inline function 'kotlin.contracts.contract' call
  // Inline function 'com.tuvi.core.ChartJson.encode.item.<anonymous>' call
  this_0.rf('name', i.s8_1);
  this_0.rf('nature', i.t8_1.yf_1);
  this_0.rf('meaning', i.u8_1);
  return this_0.vf();
}
function ChartJson$encode$lambda$lambda($starNames) {
  return function (s) {
    var this_0 = $starNames;
    var element = s.ve_1;
    this_0.e(element);
    // Inline function 'kotlin.also' call
    var this_1 = new Obj();
    // Inline function 'kotlin.contracts.contract' call
    // Inline function 'com.tuvi.core.ChartJson.encode.<anonymous>.<anonymous>.<anonymous>.<anonymous>' call
    this_1.rf('name', s.ve_1);
    this_1.rf('label', s.zf());
    this_1.rf('kind', s.ag().o1_1);
    var tmp0_safe_receiver = s.we_1;
    var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.eg_1;
    this_1.rf('brightness', tmp1_elvis_lhs == null ? '' : tmp1_elvis_lhs);
    this_1.tf('luu', s.xe_1);
    return this_1.vf();
  };
}
function ChartJson$encode$lambda($c, $starNames) {
  return function (p) {
    var r = Interpretation_getInstance().of($c, p);
    // Inline function 'kotlin.also' call
    var this_0 = new Obj();
    // Inline function 'kotlin.contracts.contract' call
    // Inline function 'com.tuvi.core.ChartJson.encode.<anonymous>.<anonymous>' call
    this_0.sf('chi', p.oc_1);
    this_0.rf('chiName', p.yc());
    this_0.rf('canChi', p.gg());
    this_0.rf('tag', ChartExtras_getInstance().nc(p));
    this_0.rf('name', p.qc_1);
    this_0.tf('isThan', p.rc_1);
    this_0.sf('daiHan', p.sc_1);
    this_0.rf('tieuHan', CanChi_getInstance().s9_1.k(p.tc_1));
    this_0.rf('trangSinh', p.uc_1);
    this_0.tf('tuan', p.wc_1);
    this_0.tf('triet', p.xc_1);
    var tmp0_elvis_lhs = ChartExtras_getInstance().zc($c, p.oc_1);
    this_0.rf('daiVan', tmp0_elvis_lhs == null ? '' : tmp0_elvis_lhs);
    var tmp1_safe_receiver = ChartExtras_getInstance().ue($c, p.oc_1);
    var tmp2_elvis_lhs = tmp1_safe_receiver == null ? null : tmp1_safe_receiver.toString();
    this_0.uf('month', tmp2_elvis_lhs == null ? 'null' : tmp2_elvis_lhs);
    this_0.uf('stars', joinToString_0(p.vc_1, ',', '[', ']', VOID, VOID, ChartJson$encode$lambda$lambda($starNames)));
    // Inline function 'kotlin.also' call
    var this_1 = new Obj();
    // Inline function 'kotlin.contracts.contract' call
    // Inline function 'com.tuvi.core.ChartJson.encode.<anonymous>.<anonymous>.<anonymous>' call
    this_1.rf('rating', r.if_1.jg_1);
    this_1.rf('ratingKey', r.if_1.o1_1);
    this_1.sf('score', r.jf_1);
    this_1.rf('focus', r.kf_1);
    this_1.uf('paragraphs', strList(ChartJson_instance, r.lf_1));
    this_0.uf('reading', this_1.vf());
    return this_0.vf();
  };
}
function ChartJson$encode$lambda_0(s) {
  // Inline function 'kotlin.also' call
  var this_0 = new Obj();
  // Inline function 'kotlin.contracts.contract' call
  // Inline function 'com.tuvi.core.ChartJson.encode.<anonymous>.<anonymous>' call
  this_0.rf('title', s.kg_1);
  this_0.uf('paragraphs', strList(ChartJson_instance, s.lg_1));
  return this_0.vf();
}
function ChartJson$encode$lambda_1(a) {
  // Inline function 'kotlin.also' call
  var this_0 = new Obj();
  // Inline function 'kotlin.contracts.contract' call
  // Inline function 'com.tuvi.core.ChartJson.encode.<anonymous>.<anonymous>' call
  this_0.rf('name', a.dc_1);
  this_0.rf('palace', a.ec_1);
  // Inline function 'kotlin.math.roundToInt' call
  var this_1 = a.fc_1 * 100;
  var tmp$ret$0 = roundToInt(this_1);
  this_0.sf('percent', tmp$ret$0);
  this_0.rf('label', a.gc_1);
  return this_0.vf();
}
function ChartJson$strList$lambda(it) {
  return ChartJson_instance.y8(it);
}
function ChartJson() {
  this.v8_1 = 1;
  this.w8_1 = 1901;
  this.x8_1 = 2099;
}
protoOf(ChartJson).mg = function (name, gender, day, month, year, hourChi, viewYear) {
  var tmp;
  switch (gender) {
    case 'NAM':
      tmp = Gender_NAM_getInstance();
      break;
    case 'NU':
      tmp = Gender_NU_getInstance();
      break;
    default:
      return error(this, 'Gi\u1EDBi t\xEDnh kh\xF4ng h\u1EE3p l\u1EC7');
  }
  var g = tmp;
  if (!(1901 <= year ? year <= 2099 : false))
    return error(this, 'N\u0103m sinh c\u1EA7n t\u1EEB 1901 \u0111\u1EBFn 2099');
  if (!(1 <= month ? month <= 12 : false) || !(1 <= day ? day <= Almanac_getInstance().qb(month, year) : false))
    return error(this, 'Ng\xE0y sinh kh\xF4ng h\u1EE3p l\u1EC7');
  if (!(0 <= hourChi ? hourChi <= 11 : false))
    return error(this, 'Gi\u1EDD sinh kh\xF4ng h\u1EE3p l\u1EC7');
  if (!(1901 <= viewYear ? viewYear <= 2099 : false))
    return error(this, 'N\u0103m xem h\u1EA1n kh\xF4ng h\u1EE3p l\u1EC7');
  var tmp_0 = TuViCalculator_getInstance();
  // Inline function 'kotlin.text.trim' call
  var tmp$ret$0 = toString_1(trim(isCharSequence(name) ? name : THROW_CCE()));
  var chart = tmp_0.ng(new BirthInput(tmp$ret$0, g, new SolarDate(day, month, year), hourChi, viewYear));
  return this.og(chart);
};
protoOf(ChartJson).pg = function (day, month, year, leap) {
  if (!(1901 <= year ? year <= 2099 : false))
    return '';
  var tmp0_elvis_lhs = LunarCalendar_instance.qg(new LunarDate(day, month, year, leap));
  var tmp;
  if (tmp0_elvis_lhs == null) {
    return '';
  } else {
    tmp = tmp0_elvis_lhs;
  }
  var s = tmp;
  return '' + s.bb_1 + '/' + s.cb_1 + '/' + s.db_1;
};
protoOf(ChartJson).og = function (c) {
  var o = new Obj();
  o.sf('schemaVersion', 1);
  // Inline function 'kotlin.also' call
  var this_0 = new Obj();
  // Inline function 'kotlin.contracts.contract' call
  // Inline function 'com.tuvi.core.ChartJson.encode.<anonymous>' call
  this_0.rf('name', c.ad_1.rg_1);
  this_0.rf('gender', c.ad_1.sg_1.yg_1);
  this_0.rf('solar', c.ad_1.tg_1.toString());
  this_0.sf('hourChi', c.ad_1.ug_1);
  this_0.rf('hour', CanChi_getInstance().s9_1.k(c.ad_1.ug_1) + ' (' + CanChi_getInstance().t9_1.k(c.ad_1.ug_1) + ')');
  this_0.sf('viewYear', c.ad_1.vg_1);
  o.uf('input', this_0.vf());
  o.rf('lunar', c.bd_1.toString());
  o.rf('yearCanChi', CanChi_getInstance().nb(c.cd_1, c.dd_1));
  o.rf('monthCanChi', CanChi_getInstance().nb(c.ed_1, c.fd_1));
  o.rf('dayCanChi', CanChi_getInstance().nb(c.gd_1, c.hd_1));
  o.rf('hourCanChi', CanChi_getInstance().nb(c.id_1, c.ad_1.ug_1));
  o.rf('amDuong', c.jd_1);
  o.tf('amDuongThuanLy', c.sd_1);
  o.rf('banMenh', c.ld_1.wb_1);
  o.rf('banMenhElement', c.ld_1.xb_1.tb_1);
  o.rf('cuc', c.md_1.df_1);
  o.rf('cucMenh', ChartExtras_getInstance().ze(c));
  o.rf('chuMenh', c.pd_1);
  o.rf('chuThan', c.qd_1);
  o.rf('thanCu', c.rd_1);
  o.sf('menhChi', c.nd_1);
  o.sf('thanChi', c.od_1);
  var tmp0_safe_receiver = ChartExtras_getInstance().ye(c);
  var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.qc_1;
  o.rf('laiNhan', tmp1_elvis_lhs == null ? '' : tmp1_elvis_lhs);
  o.rf('viewYearCanChi', c.ud_1);
  o.sf('viewAge', c.vd_1);
  var tmp2_safe_receiver = c.wd_1;
  var tmp3_elvis_lhs = tmp2_safe_receiver == null ? null : tmp2_safe_receiver.toString();
  o.uf('currentDaiHanChi', tmp3_elvis_lhs == null ? 'null' : tmp3_elvis_lhs);
  o.sf('tieuHanPalaceChi', c.xd_1);
  var starNames = LinkedHashSet_init_$Create$();
  o.uf('palaces', joinToString_0(c.td_1, ',', '[', ']', VOID, VOID, ChartJson$encode$lambda(c, starNames)));
  var tmp = Interpretation_getInstance().zg(c);
  o.uf('overview', joinToString_0(tmp, ',', '[', ']', VOID, VOID, ChartJson$encode$lambda_0));
  var tmp_0 = ChartExtras_getInstance().ff(c);
  o.uf('yearSummary', joinToString_0(tmp_0, ',', '[', ']', VOID, VOID, ChartJson$encode$lambda_1));
  var f = YearlyFortune_getInstance().ah(c.bd_1.kb_1, c.ad_1.sg_1, c.ad_1.vg_1);
  // Inline function 'kotlin.also' call
  var this_1 = new Obj();
  // Inline function 'kotlin.contracts.contract' call
  // Inline function 'com.tuvi.core.ChartJson.encode.<anonymous>' call
  this_1.sf('age', f.fh_1);
  this_1.rf('viewYearCanChi', f.eh_1);
  this_1.uf('star', encode$item(f.gh_1));
  this_1.sf('starMonthlyDay', f.hh_1);
  this_1.uf('han', encode$item(f.ih_1));
  this_1.uf('tamTai', encode$item(f.jh_1));
  this_1.uf('kimLau', encode$item(f.kh_1));
  this_1.uf('hoangOc', encode$item(f.lh_1));
  o.uf('yearly', this_1.vf());
  // Inline function 'kotlin.also' call
  var this_2 = new Obj();
  // Inline function 'kotlin.contracts.contract' call
  // Inline function 'com.tuvi.core.ChartJson.encode.<anonymous>' call
  var _iterator__ex2g4s = starNames.g();
  while (_iterator__ex2g4s.h()) {
    var n = _iterator__ex2g4s.i();
    var s = Stars_getInstance().ki(n);
    // Inline function 'kotlin.also' call
    var this_3 = new Obj();
    // Inline function 'kotlin.contracts.contract' call
    // Inline function 'com.tuvi.core.ChartJson.encode.<anonymous>.<anonymous>' call
    this_3.rf('kind', s.mi_1.o1_1);
    var tmp0_safe_receiver_0 = s.ni_1;
    var tmp1_elvis_lhs_0 = tmp0_safe_receiver_0 == null ? null : tmp0_safe_receiver_0.tb_1;
    this_3.rf('element', tmp1_elvis_lhs_0 == null ? '' : tmp1_elvis_lhs_0);
    this_3.rf('meaning', s.oi_1);
    this_2.uf(n, this_3.vf());
  }
  o.uf('starInfo', this_2.vf());
  return o.vf();
};
protoOf(ChartJson).y8 = function (s) {
  var sb = StringBuilder_init_$Create$(s.length + 2 | 0);
  sb.n5(_Char___init__impl__6a9atx(34));
  var inductionVariable = 0;
  var last = s.length;
  while (inductionVariable < last) {
    var ch = charSequenceGet(s, inductionVariable);
    inductionVariable = inductionVariable + 1 | 0;
    if (ch === _Char___init__impl__6a9atx(34))
      sb.m5('\\"');
    else if (ch === _Char___init__impl__6a9atx(92))
      sb.m5('\\\\');
    else if (ch === _Char___init__impl__6a9atx(10))
      sb.m5('\\n');
    else if (ch === _Char___init__impl__6a9atx(13))
      sb.m5('\\r');
    else if (ch === _Char___init__impl__6a9atx(9))
      sb.m5('\\t');
    else {
      // Inline function 'kotlin.code' call
      if (Char__toInt_impl_vasixd(ch) < 32) {
        // Inline function 'kotlin.code' call
        var tmp$ret$1 = Char__toInt_impl_vasixd(ch);
        sb.m5('\\u' + padStart(toString_2(tmp$ret$1, 16), 4, _Char___init__impl__6a9atx(48)));
      } else {
        sb.n5(ch);
      }
    }
  }
  sb.n5(_Char___init__impl__6a9atx(34));
  return sb.toString();
};
var ChartJson_instance;
function ChartJson_getInstance() {
  return ChartJson_instance;
}
function PersonFull(name, gender, solar, hourChi) {
  this.pi_1 = name;
  this.qi_1 = gender;
  this.ri_1 = solar;
  this.si_1 = hourChi;
}
protoOf(PersonFull).toString = function () {
  return 'PersonFull(name=' + this.pi_1 + ', gender=' + this.qi_1.toString() + ', solar=' + this.ri_1.toString() + ', hourChi=' + this.si_1 + ')';
};
protoOf(PersonFull).hashCode = function () {
  var result = getStringHashCode(this.pi_1);
  result = imul_0(result, 31) + this.qi_1.hashCode() | 0;
  result = imul_0(result, 31) + this.ri_1.hashCode() | 0;
  result = imul_0(result, 31) + (this.si_1 == null ? 0 : this.si_1) | 0;
  return result;
};
protoOf(PersonFull).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof PersonFull))
    return false;
  var tmp0_other_with_cast = other instanceof PersonFull ? other : THROW_CCE();
  if (!(this.pi_1 === tmp0_other_with_cast.pi_1))
    return false;
  if (!this.qi_1.equals(tmp0_other_with_cast.qi_1))
    return false;
  if (!this.ri_1.equals(tmp0_other_with_cast.ri_1))
    return false;
  if (!(this.si_1 == tmp0_other_with_cast.si_1))
    return false;
  return true;
};
function CompatSection(title, criteria) {
  this.ti_1 = title;
  this.ui_1 = criteria;
}
protoOf(CompatSection).vi = function () {
  // Inline function 'kotlin.collections.sumOf' call
  var sum = 0;
  var tmp0_iterator = this.ui_1.g();
  while (tmp0_iterator.h()) {
    var element = tmp0_iterator.i();
    var tmp = sum;
    // Inline function 'com.tuvi.core.CompatSection.<get-score>.<anonymous>' call
    sum = tmp + element.bj_1.zi_1 | 0;
  }
  return sum;
};
protoOf(CompatSection).dj = function () {
  return imul_0(this.ui_1.j(), 2);
};
protoOf(CompatSection).toString = function () {
  return 'CompatSection(title=' + this.ti_1 + ', criteria=' + toString_1(this.ui_1) + ')';
};
protoOf(CompatSection).hashCode = function () {
  var result = getStringHashCode(this.ti_1);
  result = imul_0(result, 31) + hashCode(this.ui_1) | 0;
  return result;
};
protoOf(CompatSection).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof CompatSection))
    return false;
  var tmp0_other_with_cast = other instanceof CompatSection ? other : THROW_CCE();
  if (!(this.ti_1 === tmp0_other_with_cast.ti_1))
    return false;
  if (!equals(this.ui_1, tmp0_other_with_cast.ui_1))
    return false;
  return true;
};
function byDay$weakest(m) {
  // Inline function 'kotlin.collections.minOf' call
  var iterator = get_entries().g();
  if (!iterator.h())
    throw NoSuchElementException_init_$Create$();
  // Inline function 'com.tuvi.core.CompatDeep.byDay.weakest.<anonymous>' call
  var it = iterator.i();
  var tmp0_elvis_lhs = m.l1(it);
  var minValue = tmp0_elvis_lhs == null ? 0 : tmp0_elvis_lhs;
  while (iterator.h()) {
    // Inline function 'com.tuvi.core.CompatDeep.byDay.weakest.<anonymous>' call
    var it_0 = iterator.i();
    var tmp0_elvis_lhs_0 = m.l1(it_0);
    var v = tmp0_elvis_lhs_0 == null ? 0 : tmp0_elvis_lhs_0;
    if (compareTo(minValue, v) > 0) {
      minValue = v;
    }
  }
  var lo = minValue;
  // Inline function 'kotlin.collections.filter' call
  // Inline function 'kotlin.collections.filterTo' call
  var this_0 = get_entries();
  var destination = ArrayList_init_$Create$();
  var tmp0_iterator = this_0.g();
  while (tmp0_iterator.h()) {
    var element = tmp0_iterator.i();
    // Inline function 'com.tuvi.core.CompatDeep.byDay.weakest.<anonymous>' call
    var tmp0_elvis_lhs_1 = m.l1(element);
    if ((tmp0_elvis_lhs_1 == null ? 0 : tmp0_elvis_lhs_1) === lo) {
      destination.e(element);
    }
  }
  return destination;
}
function byDay$names(l) {
  return joinToString_0(l, ', ', VOID, VOID, VOID, VOID, CompatDeep$byDay$names$lambda);
}
function weddingYear$fortune($year, p) {
  return YearlyFortune_getInstance().ah(LunarCalendar_instance.fb(p.ri_1).kb_1, p.qi_1, $year);
}
function byChart$loveStars(c, n) {
  // Inline function 'kotlin.collections.map' call
  // Inline function 'kotlin.collections.filterNot' call
  // Inline function 'kotlin.collections.filterNotTo' call
  var this_0 = c.gf('Phu Th\xEA').vc_1;
  var destination = ArrayList_init_$Create$();
  var tmp0_iterator = this_0.g();
  while (tmp0_iterator.h()) {
    var element = tmp0_iterator.i();
    // Inline function 'com.tuvi.core.CompatDeep.byChart.loveStars.<anonymous>' call
    if (!element.xe_1) {
      destination.e(element);
    }
  }
  // Inline function 'kotlin.collections.mapTo' call
  var destination_0 = ArrayList_init_$Create$_0(collectionSizeOrDefault(destination, 10));
  var tmp0_iterator_0 = destination.g();
  while (tmp0_iterator_0.h()) {
    var item = tmp0_iterator_0.i();
    // Inline function 'com.tuvi.core.CompatDeep.byChart.loveStars.<anonymous>' call
    var tmp$ret$3 = item.ve_1;
    destination_0.e(tmp$ret$3);
  }
  var stars = destination_0;
  // Inline function 'kotlin.collections.filter' call
  // Inline function 'kotlin.collections.filterTo' call
  var destination_1 = ArrayList_init_$Create$();
  var tmp0_iterator_1 = stars.g();
  while (tmp0_iterator_1.h()) {
    var element_0 = tmp0_iterator_1.i();
    // Inline function 'com.tuvi.core.CompatDeep.byChart.loveStars.<anonymous>' call
    if (CompatDeep_getInstance().hj_1.f1(element_0)) {
      destination_1.e(element_0);
    }
  }
  var good = destination_1;
  // Inline function 'kotlin.collections.filter' call
  // Inline function 'kotlin.collections.filterTo' call
  var destination_2 = ArrayList_init_$Create$();
  var tmp0_iterator_2 = stars.g();
  while (tmp0_iterator_2.h()) {
    var element_1 = tmp0_iterator_2.i();
    // Inline function 'com.tuvi.core.CompatDeep.byChart.loveStars.<anonymous>' call
    if (CompatDeep_getInstance().ij_1.f1(element_1)) {
      destination_2.e(element_1);
    }
  }
  var bad = destination_2;
  return good.j() > bad.j() ? new Criterion('Duy\xEAn v\u1EE3 ch\u1ED3ng c\u1EE7a ' + n, Verdict_TOT_getInstance(), 'Cung Phu Th\xEA c\xF3 ' + joinToString_0(good) + ': t\xECnh c\u1EA3m thu\u1EADn, d\u1EC5 c\xF3 h\u1EF7 s\u1EF1.') : bad.j() > good.j() ? new Criterion('Duy\xEAn v\u1EE3 ch\u1ED3ng c\u1EE7a ' + n, Verdict_XAU_getInstance(), 'Cung Phu Th\xEA c\xF3 ' + joinToString_0(bad) + ': d\u1EC5 tr\u1EAFc tr\u1EDF, c\u1EA7n ki\xEAn nh\u1EABn v\xE0 th\u1EB3ng th\u1EAFn v\u1EDBi nhau.') : new Criterion('Duy\xEAn v\u1EE3 ch\u1ED3ng c\u1EE7a ' + n, Verdict_BINH_getInstance(), 'Cung Phu Th\xEA c\xE2n b\u1EB1ng gi\u1EEFa sao thu\u1EADn v\xE0 sao c\u1EA7n l\u01B0u t\xE2m.');
}
function cucMenh$ok(c, m) {
  var e = c.md_1.ef_1;
  var n = m.ld_1.xb_1;
  return e.equals(n) || e.ub(n) || n.ub(e);
}
function CompatDeep$byDay$names$lambda(it) {
  return it.tb_1;
}
function CompatDeep() {
  CompatDeep_instance = this;
  this.ej_1 = listOf_0([Element_MOC_getInstance(), Element_MOC_getInstance(), Element_HOA_getInstance(), Element_HOA_getInstance(), Element_THO_getInstance(), Element_THO_getInstance(), Element_KIM_getInstance(), Element_KIM_getInstance(), Element_THUY_getInstance(), Element_THUY_getInstance()]);
  this.fj_1 = setOf_0([setOf_0([0, 1]), setOf_0([2, 11]), setOf_0([3, 10]), setOf_0([4, 9]), setOf_0([5, 8]), setOf_0([6, 7])]);
  this.gj_1 = setOf_0([setOf_0([0, 7]), setOf_0([1, 6]), setOf_0([2, 5]), setOf_0([3, 4]), setOf_0([8, 11]), setOf_0([9, 10])]);
  this.hj_1 = setOf_0(['H\u1ED3ng Loan', 'Thi\xEAn H\u1EF7', '\u0110\xE0o Hoa', 'H\xF3a L\u1ED9c', 'H\xF3a Khoa', 'Long Tr\xEC', 'Ph\u01B0\u1EE3ng C\xE1c', 'Thi\xEAn \u0110\u1EE9c', 'Nguy\u1EC7t \u0110\u1EE9c']);
  this.ij_1 = setOf_0(['H\xF3a K\u1EF5', '\u0110\xE0 La', 'K\xECnh D\u01B0\u01A1ng', '\u0110\u1ECBa Kh\xF4ng', '\u0110\u1ECBa Ki\u1EBFp', 'C\xF4 Th\u1EA7n', 'Qu\u1EA3 T\xFA', 'Thi\xEAn H\xECnh', 'Linh Tinh', 'H\u1ECFa Tinh']);
}
protoOf(CompatDeep).jj = function (a, b) {
  var ja = LunarCalendar_instance.eb(a.ri_1.bb_1, a.ri_1.cb_1, a.ri_1.db_1);
  var jb = LunarCalendar_instance.eb(b.ri_1.bb_1, b.ri_1.cb_1, b.ri_1.db_1);
  var ca = CanChi_getInstance().gb(ja);
  var cb = CanChi_getInstance().gb(jb);
  var xa = CanChi_getInstance().hb(ja);
  var xb = CanChi_getInstance().hb(jb);
  var names = CanChi_getInstance().nb(ca, xa) + ' \u2013 ' + CanChi_getInstance().nb(cb, xb);
  var chi = CanChi_getInstance().mb(xa - xb | 0) === 6 ? new Criterion('Chi ng\xE0y sinh', Verdict_XAU_getInstance(), names + ': l\u1EE5c xung, d\u1EC5 kh\xE1c quan \u0111i\u1EC3m; c\u1EA7n nh\u01B0\u1EDDng nh\u1ECBn, l\u1EAFng nghe.') : this.fj_1.f1(setOf_0([xa, xb])) ? new Criterion('Chi ng\xE0y sinh', Verdict_TOT_getInstance(), names + ': l\u1EE5c h\u1EE3p, d\u1EC5 \u0111\u1ED3ng c\u1EA3m trong sinh ho\u1EA1t h\u1EB1ng ng\xE0y.') : !(xa === xb) && (xa % 4 | 0) === (xb % 4 | 0) ? new Criterion('Chi ng\xE0y sinh', Verdict_TOT_getInstance(), names + ': tam h\u1EE3p, chung ch\xED h\u01B0\u1EDBng.') : this.gj_1.f1(setOf_0([xa, xb])) ? new Criterion('Chi ng\xE0y sinh', Verdict_XAU_getInstance(), names + ': l\u1EE5c h\u1EA1i, d\u1EC5 hi\u1EC3u l\u1EA7m v\u1EB7t.') : new Criterion('Chi ng\xE0y sinh', Verdict_BINH_getInstance(), names + ': kh\xF4ng xung kh\xF4ng h\u1EE3p.');
  var ea = this.ej_1.k(ca);
  var eb = this.ej_1.k(cb);
  var can = CanChi_getInstance().va(ca - cb | 0, 10) === 5 ? new Criterion('Nh\u1EADt ch\u1EE7 (can ng\xE0y)', Verdict_TOT_getInstance(), CanChi_getInstance().r9_1.k(ca) + ' \u2013 ' + CanChi_getInstance().r9_1.k(cb) + ': can h\u1EE3p, h\xFAt nhau t\u1EF1 nhi\xEAn.') : ea.equals(eb) ? new Criterion('Nh\u1EADt ch\u1EE7 (can ng\xE0y)', Verdict_BINH_getInstance(), 'C\xF9ng h\xE0nh ' + ea.tb_1 + ': gi\u1ED1ng t\xEDnh nhau, d\u1EC5 hi\u1EC3u nhau nh\u01B0ng c\u0169ng d\u1EC5 c\xF9ng c\u1EE9ng.') : ea.ub(eb) || eb.ub(ea) ? new Criterion('Nh\u1EADt ch\u1EE7 (can ng\xE0y)', Verdict_TOT_getInstance(), ea.tb_1 + ' \u2013 ' + eb.tb_1 + ' t\u01B0\u01A1ng sinh: b\u1ED5 tr\u1EE3 cho nhau.') : CanChi_getInstance().bc(ca) === CanChi_getInstance().bc(cb) ? new Criterion('Nh\u1EADt ch\u1EE7 (can ng\xE0y)', Verdict_XAU_getInstance(), CanChi_getInstance().r9_1.k(ca) + ' \u2013 ' + CanChi_getInstance().r9_1.k(cb) + ': can xung (' + ea.tb_1 + ' \u2013 ' + eb.tb_1 + ' t\u01B0\u01A1ng kh\u1EAFc): c\u1EA7n t\xF4n tr\u1ECDng kh\xE1c bi\u1EC7t.') : new Criterion('Nh\u1EADt ch\u1EE7 (can ng\xE0y)', Verdict_BINH_getInstance(), CanChi_getInstance().r9_1.k(ca) + ' \u2013 ' + CanChi_getInstance().r9_1.k(cb) + ': ' + ea.tb_1 + ' \u2013 ' + eb.tb_1 + ' kh\u1EAFc nh\u1EB9 (kh\xE1c \xE2m d\u01B0\u01A1ng), kh\xF4ng ph\u1EA3i xung.');
  var criteria = mutableListOf([chi, can]);
  var la = LunarCalendar_instance.fb(a.ri_1);
  var lb = LunarCalendar_instance.fb(b.ri_1);
  var ma = CanChi_getInstance().pb(la.jb_1);
  var mb = CanChi_getInstance().pb(lb.jb_1);
  // Inline function 'kotlin.collections.plusAssign' call
  var element = CanChi_getInstance().mb(ma - mb | 0) === 6 ? new Criterion('Th\xE1ng sinh', Verdict_XAU_getInstance(), 'Th\xE1ng ' + la.jb_1 + ' v\xE0 th\xE1ng ' + lb.jb_1 + ' \xE2m l\u1ECBch xung nhau: nh\u1ECBp s\u1ED1ng, th\xF3i quen d\u1EC5 ng\u01B0\u1EE3c nhau.') : this.fj_1.f1(setOf_0([ma, mb])) || (!(ma === mb) && (ma % 4 | 0) === (mb % 4 | 0)) ? new Criterion('Th\xE1ng sinh', Verdict_TOT_getInstance(), 'Th\xE1ng ' + la.jb_1 + ' v\xE0 th\xE1ng ' + lb.jb_1 + ' \xE2m l\u1ECBch h\u1EE3p nhau: d\u1EC5 h\xF2a nh\u1ECBp sinh ho\u1EA1t.') : new Criterion('Th\xE1ng sinh', Verdict_BINH_getInstance(), 'Th\xE1ng ' + la.jb_1 + ' v\xE0 th\xE1ng ' + lb.jb_1 + ' \xE2m l\u1ECBch b\xECnh h\xF2a.');
  criteria.e(element);
  var ea2 = this.kj(a);
  var eb2 = this.kj(b);
  var weakA = byDay$weakest(ea2);
  var weakB = byDay$weakest(eb2);
  // Inline function 'kotlin.collections.filter' call
  // Inline function 'kotlin.collections.filterTo' call
  var destination = ArrayList_init_$Create$();
  var tmp0_iterator = weakA.g();
  while (tmp0_iterator.h()) {
    var element_0 = tmp0_iterator.i();
    // Inline function 'com.tuvi.core.CompatDeep.byDay.<anonymous>' call
    var tmp0_elvis_lhs = eb2.l1(element_0);
    if ((tmp0_elvis_lhs == null ? 0 : tmp0_elvis_lhs) >= 2) {
      destination.e(element_0);
    }
  }
  var fillA = destination;
  // Inline function 'kotlin.collections.filter' call
  // Inline function 'kotlin.collections.filterTo' call
  var destination_0 = ArrayList_init_$Create$();
  var tmp0_iterator_0 = weakB.g();
  while (tmp0_iterator_0.h()) {
    var element_1 = tmp0_iterator_0.i();
    // Inline function 'com.tuvi.core.CompatDeep.byDay.<anonymous>' call
    var tmp0_elvis_lhs_0 = ea2.l1(element_1);
    if ((tmp0_elvis_lhs_0 == null ? 0 : tmp0_elvis_lhs_0) >= 2) {
      destination_0.e(element_1);
    }
  }
  var fillB = destination_0;
  // Inline function 'kotlin.collections.plusAssign' call
  var tmp;
  var tmp_0;
  // Inline function 'kotlin.collections.isNotEmpty' call
  if (!fillA.l()) {
    // Inline function 'kotlin.collections.isNotEmpty' call
    tmp_0 = !fillB.l();
  } else {
    tmp_0 = false;
  }
  if (tmp_0) {
    tmp = new Criterion('Ng\u0169 h\xE0nh b\u1ED5 tr\u1EE3', Verdict_TOT_getInstance(), a.pi_1 + ' y\u1EBFu h\xE0nh ' + byDay$names(weakA) + ', ' + b.pi_1 + ' c\xF3 nhi\u1EC1u ' + byDay$names(fillA) + '; ' + b.pi_1 + ' y\u1EBFu h\xE0nh ' + byDay$names(weakB) + ', ' + a.pi_1 + ' c\xF3 nhi\u1EC1u ' + byDay$names(fillB) + ': b\xF9 \u0111\u1EAFp cho nhau r\u1EA5t t\u1ED1t.');
  } else {
    // Inline function 'kotlin.collections.isNotEmpty' call
    if (!fillA.l()) {
      tmp = new Criterion('Ng\u0169 h\xE0nh b\u1ED5 tr\u1EE3', Verdict_TOT_getInstance(), a.pi_1 + ' y\u1EBFu h\xE0nh ' + byDay$names(weakA) + ': ' + b.pi_1 + ' c\xF3 nhi\u1EC1u ' + byDay$names(fillA) + ', b\xF9 \u0111\u01B0\u1EE3c cho ' + a.pi_1 + '.');
    } else {
      // Inline function 'kotlin.collections.isNotEmpty' call
      if (!fillB.l()) {
        tmp = new Criterion('Ng\u0169 h\xE0nh b\u1ED5 tr\u1EE3', Verdict_TOT_getInstance(), b.pi_1 + ' y\u1EBFu h\xE0nh ' + byDay$names(weakB) + ': ' + a.pi_1 + ' c\xF3 nhi\u1EC1u ' + byDay$names(fillB) + ', b\xF9 \u0111\u01B0\u1EE3c cho ' + b.pi_1 + '.');
      } else {
        tmp = new Criterion('Ng\u0169 h\xE0nh b\u1ED5 tr\u1EE3', Verdict_BINH_getInstance(), 'Ng\u0169 h\xE0nh hai ng\u01B0\u1EDDi kh\xF4ng b\xF9 tr\u1EEB r\xF5 cho nhau (' + a.pi_1 + ' y\u1EBFu ' + byDay$names(weakA) + ', ' + b.pi_1 + ' y\u1EBFu ' + byDay$names(weakB) + ').');
      }
    }
  }
  var element_2 = tmp;
  criteria.e(element_2);
  return new CompatSection('Theo ng\xE0y th\xE1ng sinh', criteria);
};
protoOf(CompatDeep).kj = function (p) {
  var l = LunarCalendar_instance.fb(p.ri_1);
  var jd = LunarCalendar_instance.eb(p.ri_1.bb_1, p.ri_1.cb_1, p.ri_1.db_1);
  var pillars = mutableListOf([to(CanChi_getInstance().yb(l.kb_1), CanChi_getInstance().zb(l.kb_1)), to(CanChi_getInstance().ob(l.kb_1, l.jb_1), CanChi_getInstance().pb(l.jb_1)), to(CanChi_getInstance().gb(jd), CanChi_getInstance().hb(jd))]);
  var tmp0_safe_receiver = p.si_1;
  if (tmp0_safe_receiver == null)
    null;
  else {
    // Inline function 'kotlin.let' call
    // Inline function 'kotlin.contracts.contract' call
    var element = to(CanChi_getInstance().ac(CanChi_getInstance().gb(jd), tmp0_safe_receiver), tmp0_safe_receiver);
    pillars.e(element);
  }
  // Inline function 'kotlin.collections.associateWith' call
  var this_0 = get_entries();
  var result = LinkedHashMap_init_$Create$_0(coerceAtLeast(mapCapacity(collectionSizeOrDefault(this_0, 10)), 16));
  // Inline function 'kotlin.collections.associateWithTo' call
  var tmp0_iterator = this_0.g();
  while (tmp0_iterator.h()) {
    var element_0 = tmp0_iterator.i();
    // Inline function 'com.tuvi.core.CompatDeep.elementCount.<anonymous>' call
    result.z2(element_0, 0);
  }
  var counts = toMutableMap(result);
  // Inline function 'kotlin.collections.forEach' call
  var tmp0_iterator_0 = pillars.g();
  while (tmp0_iterator_0.h()) {
    var element_1 = tmp0_iterator_0.i();
    // Inline function 'com.tuvi.core.CompatDeep.elementCount.<anonymous>' call
    var can = element_1.f7();
    var chi = element_1.g7();
    // Inline function 'kotlin.collections.set' call
    var key = CompatDeep_getInstance().ej_1.k(can);
    var value = getValue(counts, CompatDeep_getInstance().ej_1.k(can)) + 1 | 0;
    counts.z2(key, value);
    var ce = ChartExtras_getInstance().mc(chi);
    // Inline function 'kotlin.collections.set' call
    var value_0 = getValue(counts, ce) + 1 | 0;
    counts.z2(ce, value_0);
  }
  return counts;
};
protoOf(CompatDeep).lj = function (a, b, year) {
  // Inline function 'kotlin.collections.mutableListOf' call
  var list = ArrayList_init_$Create$();
  // Inline function 'kotlin.collections.forEach' call
  var tmp0_iterator = listOf_0([a, b]).g();
  while (tmp0_iterator.h()) {
    var element = tmp0_iterator.i();
    // Inline function 'com.tuvi.core.CompatDeep.weddingYear.<anonymous>' call
    var f = weddingYear$fortune(year, element);
    if (element.qi_1.equals(Gender_NU_getInstance())) {
      // Inline function 'kotlin.collections.plusAssign' call
      var tmp;
      if (f.kh_1.t8_1.equals(Nature_XAU_getInstance())) {
        tmp = new Criterion('Kim L\xE2u c\u1EE7a ' + element.pi_1, Verdict_XAU_getInstance(), '' + f.fh_1 + ' tu\u1ED5i \xE2m ph\u1EA1m ' + f.kh_1.s8_1 + ': d\xE2n gian ki\xEAng c\u01B0\u1EDBi n\u0103m ' + year + ', c\xF3 th\u1EC3 l\xF9i sang n\u0103m ho\u1EB7c l\xE0m l\u1EC5 xin d\xE2u.');
      } else {
        tmp = new Criterion('Kim L\xE2u c\u1EE7a ' + element.pi_1, Verdict_TOT_getInstance(), '' + f.fh_1 + ' tu\u1ED5i \xE2m, kh\xF4ng ph\u1EA1m Kim L\xE2u n\u0103m ' + year + '.');
      }
      var element_0 = tmp;
      list.e(element_0);
    }
    // Inline function 'kotlin.collections.plusAssign' call
    var tmp_0;
    if (f.jh_1.t8_1.equals(Nature_XAU_getInstance())) {
      tmp_0 = new Criterion('Tam Tai c\u1EE7a ' + element.pi_1, Verdict_XAU_getInstance(), f.jh_1.s8_1 + ': n\xEAn c\xE2n nh\u1EAFc vi\u1EC7c l\u1EDBn n\u0103m ' + year + '.');
    } else {
      tmp_0 = new Criterion('Tam Tai c\u1EE7a ' + element.pi_1, Verdict_TOT_getInstance(), 'N\u0103m ' + year + ' kh\xF4ng ph\u1EA1m Tam Tai.');
    }
    var element_1 = tmp_0;
    list.e(element_1);
  }
  return new CompatSection('C\u01B0\u1EDBi n\u0103m ' + year, list);
};
protoOf(CompatDeep).mj = function (a, b, viewYear) {
  var tmp0_elvis_lhs = a.si_1;
  var tmp;
  if (tmp0_elvis_lhs == null) {
    return null;
  } else {
    tmp = tmp0_elvis_lhs;
  }
  var ha = tmp;
  var tmp1_elvis_lhs = b.si_1;
  var tmp_0;
  if (tmp1_elvis_lhs == null) {
    return null;
  } else {
    tmp_0 = tmp1_elvis_lhs;
  }
  var hb = tmp_0;
  var ca = TuViCalculator_getInstance().ng(new BirthInput(a.pi_1, a.qi_1, a.ri_1, ha, viewYear));
  var cb = TuViCalculator_getInstance().ng(new BirthInput(b.pi_1, b.qi_1, b.ri_1, hb, viewYear));
  // Inline function 'kotlin.collections.mutableListOf' call
  var criteria = ArrayList_init_$Create$();
  // Inline function 'kotlin.collections.plusAssign' call
  var element = this.nj(ca, 'Phu Th\xEA', cb, a.pi_1, b.pi_1, '\u0111\xFAng m\u1EABu ng\u01B0\u1EDDi ' + a.pi_1 + ' t\xECm ki\u1EBFm');
  criteria.e(element);
  // Inline function 'kotlin.collections.plusAssign' call
  var element_0 = this.nj(cb, 'Phu Th\xEA', ca, b.pi_1, a.pi_1, '\u0111\xFAng m\u1EABu ng\u01B0\u1EDDi ' + b.pi_1 + ' t\xECm ki\u1EBFm');
  criteria.e(element_0);
  // Inline function 'kotlin.collections.plusAssign' call
  var element_1 = byChart$loveStars(ca, a.pi_1);
  criteria.e(element_1);
  // Inline function 'kotlin.collections.plusAssign' call
  var element_2 = byChart$loveStars(cb, b.pi_1);
  criteria.e(element_2);
  // Inline function 'kotlin.collections.plusAssign' call
  var element_3 = this.oj(ca, cb, a.pi_1, b.pi_1);
  criteria.e(element_3);
  return new CompatSection('Theo l\xE1 s\u1ED1 t\u1EED vi', criteria);
};
protoOf(CompatDeep).nj = function (x, palace, y, xn, yn, match) {
  var pt = x.gf(palace).pj();
  var menh = y.qj().pj();
  // Inline function 'kotlin.collections.map' call
  // Inline function 'kotlin.collections.mapTo' call
  var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(pt, 10));
  var tmp0_iterator = pt.g();
  while (tmp0_iterator.h()) {
    var item = tmp0_iterator.i();
    // Inline function 'com.tuvi.core.CompatDeep.palaceVsMenh.<anonymous>' call
    var tmp$ret$0 = item.ve_1;
    destination.e(tmp$ret$0);
  }
  var tmp = destination;
  // Inline function 'kotlin.collections.map' call
  // Inline function 'kotlin.collections.mapTo' call
  var destination_0 = ArrayList_init_$Create$_0(collectionSizeOrDefault(menh, 10));
  var tmp0_iterator_0 = menh.g();
  while (tmp0_iterator_0.h()) {
    var item_0 = tmp0_iterator_0.i();
    // Inline function 'com.tuvi.core.CompatDeep.palaceVsMenh.<anonymous>' call
    var tmp$ret$3 = item_0.ve_1;
    destination_0.e(tmp$ret$3);
  }
  var common = intersect(tmp, toSet_0(destination_0));
  // Inline function 'kotlin.collections.mapNotNull' call
  // Inline function 'kotlin.collections.mapNotNullTo' call
  var destination_1 = ArrayList_init_$Create$();
  // Inline function 'kotlin.collections.forEach' call
  var tmp0_iterator_1 = pt.g();
  while (tmp0_iterator_1.h()) {
    var element = tmp0_iterator_1.i();
    // Inline function 'kotlin.collections.mapNotNullTo.<anonymous>' call
    // Inline function 'com.tuvi.core.CompatDeep.palaceVsMenh.<anonymous>' call
    var tmp0_safe_receiver = element.rj().ni_1;
    if (tmp0_safe_receiver == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      // Inline function 'kotlin.contracts.contract' call
      destination_1.e(tmp0_safe_receiver);
    }
  }
  var pe = destination_1;
  // Inline function 'kotlin.collections.mapNotNull' call
  // Inline function 'kotlin.collections.mapNotNullTo' call
  var destination_2 = ArrayList_init_$Create$();
  // Inline function 'kotlin.collections.forEach' call
  var tmp0_iterator_2 = menh.g();
  while (tmp0_iterator_2.h()) {
    var element_0 = tmp0_iterator_2.i();
    // Inline function 'kotlin.collections.mapNotNullTo.<anonymous>' call
    // Inline function 'com.tuvi.core.CompatDeep.palaceVsMenh.<anonymous>' call
    var tmp0_safe_receiver_0 = element_0.rj().ni_1;
    if (tmp0_safe_receiver_0 == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      // Inline function 'kotlin.contracts.contract' call
      destination_2.e(tmp0_safe_receiver_0);
    }
  }
  var me = destination_2;
  var name = palace + ' ' + xn + ' \u2013 M\u1EC7nh ' + yn;
  var tmp_0;
  // Inline function 'kotlin.collections.isNotEmpty' call
  if (!common.l()) {
    tmp_0 = new Criterion(name, Verdict_TOT_getInstance(), 'Cung ' + palace + ' c\u1EE7a ' + xn + ' c\xF3 ' + joinToString_0(common) + ' tr\xF9ng ch\xEDnh tinh cung M\u1EC7nh c\u1EE7a ' + yn + ': ' + match + '.');
  } else {
    if (pe.l() || me.l()) {
      tmp_0 = new Criterion(name, Verdict_BINH_getInstance(), 'Cung ' + palace + ' c\u1EE7a ' + xn + ' ho\u1EB7c cung M\u1EC7nh c\u1EE7a ' + yn + ' v\xF4 ch\xEDnh di\u1EC7u, x\xE9t th\xEAm c\xE1c m\u1EB7t kh\xE1c.');
    } else {
      var tmp$ret$15;
      $l$block_2: {
        // Inline function 'kotlin.collections.any' call
        var tmp_1;
        if (isInterface(pe, Collection)) {
          tmp_1 = pe.l();
        } else {
          tmp_1 = false;
        }
        if (tmp_1) {
          tmp$ret$15 = false;
          break $l$block_2;
        }
        var tmp0_iterator_3 = pe.g();
        while (tmp0_iterator_3.h()) {
          var element_1 = tmp0_iterator_3.i();
          // Inline function 'com.tuvi.core.CompatDeep.palaceVsMenh.<anonymous>' call
          var tmp$ret$16;
          $l$block_1: {
            // Inline function 'kotlin.collections.any' call
            var tmp_2;
            if (isInterface(me, Collection)) {
              tmp_2 = me.l();
            } else {
              tmp_2 = false;
            }
            if (tmp_2) {
              tmp$ret$16 = false;
              break $l$block_1;
            }
            var tmp0_iterator_4 = me.g();
            while (tmp0_iterator_4.h()) {
              var element_2 = tmp0_iterator_4.i();
              // Inline function 'com.tuvi.core.CompatDeep.palaceVsMenh.<anonymous>.<anonymous>' call
              if (element_1.equals(element_2) || element_1.ub(element_2) || element_2.ub(element_1)) {
                tmp$ret$16 = true;
                break $l$block_1;
              }
            }
            tmp$ret$16 = false;
          }
          if (tmp$ret$16) {
            tmp$ret$15 = true;
            break $l$block_2;
          }
        }
        tmp$ret$15 = false;
      }
      if (tmp$ret$15) {
        tmp_0 = new Criterion(name, Verdict_TOT_getInstance(), 'Ng\u0169 h\xE0nh ch\xEDnh tinh cung ' + palace + ' c\u1EE7a ' + xn + ' v\xE0 cung M\u1EC7nh c\u1EE7a ' + yn + ' t\u01B0\u01A1ng sinh/t\u01B0\u01A1ng h\xF2a.');
      } else {
        tmp_0 = new Criterion(name, Verdict_XAU_getInstance(), 'Ng\u0169 h\xE0nh ch\xEDnh tinh cung ' + palace + ' c\u1EE7a ' + xn + ' kh\u1EAFc cung M\u1EC7nh c\u1EE7a ' + yn + ': c\u1EA7n dung h\xF2a t\xEDnh c\xE1ch.');
      }
    }
  }
  return tmp_0;
};
protoOf(CompatDeep).oj = function (ca, cb, an, bn) {
  var ab = cucMenh$ok(ca, cb);
  var ba = cucMenh$ok(cb, ca);
  var t1 = ca.md_1.df_1 + ' c\u1EE7a ' + an + ' ' + (ab ? 'h\u1EE3p' : 'kh\u1EAFc') + ' m\u1EC7nh ' + cb.ld_1.wb_1 + ' c\u1EE7a ' + bn;
  var t2 = cb.md_1.df_1 + ' c\u1EE7a ' + bn + ' ' + (ba ? 'h\u1EE3p' : 'kh\u1EAFc') + ' m\u1EC7nh ' + ca.ld_1.wb_1 + ' c\u1EE7a ' + an;
  return ab && ba ? new Criterion('C\u1EE5c \u2013 M\u1EC7nh', Verdict_TOT_getInstance(), t1 + '; ' + t2 + ': t\u01B0\u01A1ng sinh/t\u01B0\u01A1ng h\xF2a c\u1EA3 hai chi\u1EC1u.') : ab || ba ? new Criterion('C\u1EE5c \u2013 M\u1EC7nh', Verdict_BINH_getInstance(), t1 + '; ' + t2 + ': m\u1ED9t chi\u1EC1u thu\u1EADn, m\u1ED9t chi\u1EC1u ch\u01B0a thu\u1EADn.') : new Criterion('C\u1EE5c \u2013 M\u1EC7nh', Verdict_XAU_getInstance(), t1 + '; ' + t2 + ': c\u1EA7n dung h\xF2a.');
};
protoOf(CompatDeep).sj = function (a, b, viewYear) {
  // Inline function 'kotlin.collections.map' call
  var this_0 = listOf_0([a, b]);
  // Inline function 'kotlin.collections.mapTo' call
  var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
  var tmp0_iterator = this_0.g();
  while (tmp0_iterator.h()) {
    var item = tmp0_iterator.i();
    // Inline function 'com.tuvi.core.CompatDeep.daiHan.<anonymous>' call
    var tmp0_elvis_lhs = item.si_1;
    var tmp;
    if (tmp0_elvis_lhs == null) {
      return null;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var h = tmp;
    var c = TuViCalculator_getInstance().ng(new BirthInput(item.pi_1, item.qi_1, item.ri_1, h, viewYear));
    var chi = c.wd_1;
    var tmp_0;
    if (chi == null) {
      tmp_0 = new Criterion('\u0110\u1EA1i h\u1EA1n c\u1EE7a ' + item.pi_1, Verdict_BINH_getInstance(), 'Ch\u01B0a v\xE0o \u0111\u1EA1i h\u1EA1n \u0111\u1EA7u ti\xEAn.');
    } else {
      var palace = c.td_1.k(chi);
      var r = Interpretation_getInstance().of(c, palace);
      var years = '' + palace.sc_1 + '\u2013' + (palace.sc_1 + 9 | 0) + ' tu\u1ED5i';
      var tmp_1;
      switch (r.if_1.p1_1) {
        case 0:
        case 1:
          tmp_1 = new Criterion('\u0110\u1EA1i h\u1EA1n c\u1EE7a ' + item.pi_1, Verdict_TOT_getInstance(), '\u0110ang \u1EDF \u0111\u1EA1i h\u1EA1n cung ' + palace.qc_1 + ' (' + years + '), sao t\u1ED1t: giai \u0111o\u1EA1n thu\u1EADn \u0111\u1EC3 l\u1EADp gia \u0111\xECnh, vun v\xE9n nh\xE0 c\u1EEDa.');
          break;
        case 2:
          tmp_1 = new Criterion('\u0110\u1EA1i h\u1EA1n c\u1EE7a ' + item.pi_1, Verdict_BINH_getInstance(), '\u0110ang \u1EDF \u0111\u1EA1i h\u1EA1n cung ' + palace.qc_1 + ' (' + years + '): giai \u0111o\u1EA1n b\xECnh \u1ED5n, m\u1ECDi vi\u1EC7c ti\u1EBFn tri\u1EC3n t\u1EEB t\u1EEB.');
          break;
        case 3:
          tmp_1 = new Criterion('\u0110\u1EA1i h\u1EA1n c\u1EE7a ' + item.pi_1, Verdict_BINH_getInstance(), '\u0110ang \u1EDF \u0111\u1EA1i h\u1EA1n cung ' + palace.qc_1 + ' (' + years + '): n\xEAn ch\u1EADm r\xE3i, chu\u1EA9n b\u1ECB k\u1EF9 tr\u01B0\u1EDBc vi\u1EC7c l\u1EDBn.');
          break;
        default:
          noWhenBranchMatchedException();
          break;
      }
      tmp_0 = tmp_1;
    }
    var tmp$ret$0 = tmp_0;
    destination.e(tmp$ret$0);
  }
  var list = destination;
  return new CompatSection('\u0110\u1EA1i h\u1EA1n hi\u1EC7n t\u1EA1i', list);
};
protoOf(CompatDeep).tj = function (a, b, from, count) {
  // Inline function 'kotlin.collections.filter' call
  // Inline function 'kotlin.collections.filterTo' call
  var this_0 = until(from, from + count | 0);
  var destination = ArrayList_init_$Create$();
  var inductionVariable = this_0.v7_1;
  var last = this_0.w7_1;
  if (inductionVariable <= last)
    do {
      var element = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      // Inline function 'com.tuvi.core.CompatDeep.goodWeddingYears.<anonymous>' call
      var y = element;
      var tmp$ret$0;
      $l$block_0: {
        // Inline function 'kotlin.collections.none' call
        var this_1 = CompatDeep_getInstance().lj(a, b, y).ui_1;
        var tmp;
        if (isInterface(this_1, Collection)) {
          tmp = this_1.l();
        } else {
          tmp = false;
        }
        if (tmp) {
          tmp$ret$0 = true;
          break $l$block_0;
        }
        var tmp0_iterator = this_1.g();
        while (tmp0_iterator.h()) {
          var element_0 = tmp0_iterator.i();
          // Inline function 'com.tuvi.core.CompatDeep.goodWeddingYears.<anonymous>.<anonymous>' call
          if (element_0.bj_1.equals(Verdict_XAU_getInstance())) {
            tmp$ret$0 = false;
            break $l$block_0;
          }
        }
        tmp$ret$0 = true;
      }
      if (tmp$ret$0) {
        destination.e(element);
      }
    }
     while (!(element === last));
  return destination;
};
protoOf(CompatDeep).uj = function (a, b, viewYear) {
  // Inline function 'kotlin.collections.map' call
  var this_0 = listOf_0([a, b]);
  // Inline function 'kotlin.collections.mapTo' call
  var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
  var tmp0_iterator = this_0.g();
  while (tmp0_iterator.h()) {
    var item = tmp0_iterator.i();
    // Inline function 'com.tuvi.core.CompatDeep.advice.<anonymous>' call
    var tmp0_elvis_lhs = item.si_1;
    var tmp;
    if (tmp0_elvis_lhs == null) {
      return null;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var h = tmp;
    var c = TuViCalculator_getInstance().ng(new BirthInput(item.pi_1, item.qi_1, item.ri_1, h, viewYear));
    var r = Interpretation_getInstance().of(c, c.gf('Phu Th\xEA'));
    var tmp_0;
    switch (r.if_1.p1_1) {
      case 0:
        tmp_0 = 'Cung Phu Th\xEA \u0111\u1EB9p: b\u1EA1n l\xE0 ng\u01B0\u1EDDi bi\u1EBFt vun \u0111\u1EAFp gia \u0111\xECnh. H\xE3y gi\u1EEF s\u1EF1 chu \u0111\xE1o v\xE0 nh\u1EEFng l\u1EDDi quan t\xE2m nh\u1ECF m\u1ED7i ng\xE0y.';
        break;
      case 1:
        tmp_0 = 'Cung Phu Th\xEA kh\xE1: t\xECnh c\u1EA3m b\u1EC1n n\u1EBFu hai ng\u01B0\u1EDDi c\xF9ng chia s\u1EBB vi\u1EC7c nh\xE0, vi\u1EC7c ti\u1EC1n b\u1EA1c r\xF5 r\xE0ng.';
        break;
      case 2:
        tmp_0 = 'Cung Phu Th\xEA b\xECnh \u1ED5n: n\xEAn d\xE0nh th\u1EDDi gian ri\xEAng cho nhau, tr\xF2 chuy\u1EC7n th\u1EB3ng th\u1EAFn khi c\xF3 \u0111i\u1EC1u ch\u01B0a vui.';
        break;
      case 3:
        tmp_0 = 'Cung Phu Th\xEA c\u1EA7n vun \u0111\u1EAFp th\xEAm: ki\xEAn nh\u1EABn, m\u1EC1m m\u1ECFng trong l\u1EDDi n\xF3i s\u1EBD gi\xFAp gia \u0111\xECnh \xEAm \u1EA5m.';
        break;
      default:
        noWhenBranchMatchedException();
        break;
    }
    var text = tmp_0;
    var tmp$ret$0 = new Criterion('L\u1EDDi khuy\xEAn cho ' + item.pi_1, Verdict_TOT_getInstance(), text);
    destination.e(tmp$ret$0);
  }
  var list = destination;
  return new CompatSection('L\u1EDDi khuy\xEAn', list);
};
protoOf(CompatDeep).vj = function (percent) {
  return percent >= 75 ? 'Hai b\u1EA1n c\xF3 nhi\u1EC1u \u0111i\u1EC3m t\u01B0\u01A1ng sinh: ng\u0169 h\xE0nh b\u1ED5 tr\u1EE3, nh\u1ECBp s\u1ED1ng h\xE0i h\xF2a. D\xE2n gian xem \u0111\xE2y l\xE0 c\u1EB7p d\u1EC5 \u0111\u1ED3ng l\xF2ng, c\xF9ng nhau x\xE2y d\u1EF1ng \u0111\u01B0\u1EE3c n\u1EC1n n\u1EBFp \u1EA5m \xEAm. H\xE3y gi\u1EEF s\u1EF1 ch\xE2n th\xE0nh v\xE0 s\u1EBB chia nh\u01B0 hi\u1EC7n t\u1EA1i.' : percent >= 60 ? 'Hai b\u1EA1n h\u1EE3p nhau \u1EDF nhi\u1EC1u \u0111i\u1EC3m quan tr\u1ECDng, v\xE0i \u0111i\u1EC3m kh\xE1c nhau nh\u1ECF ch\u1EC9 c\u1EA7n th\xEAm ch\xFAt nh\u01B0\u1EDDng nh\u1ECBn. C\xF9ng b\xE0n b\u1EA1c nh\u1EEFng vi\u1EC7c l\u1EDBn trong nh\xE0, hai b\u1EA1n s\u1EBD ng\xE0y c\xE0ng hi\u1EC3u nhau h\u01A1n.' : percent >= 45 ? 'Hai b\u1EA1n c\xF3 \u0111i\u1EC3m h\u1EE3p v\xE0 c\u0169ng c\xF3 \u0111i\u1EC3m kh\xE1c. \u0110i\u1EC1u n\xE0y r\u1EA5t b\xECnh th\u01B0\u1EDDng: ch\u1ED7 h\u1EE3p gi\xFAp g\u1EAFn k\u1EBFt, ch\u1ED7 kh\xE1c gi\xFAp b\xF9 tr\u1EEB cho nhau. Ch\u1EC9 c\u1EA7n th\u1EB3ng th\u1EAFn trao \u0111\u1ED5i v\xE0 t\xF4n tr\u1ECDng th\xF3i quen c\u1EE7a nhau l\xE0 m\u1ECDi vi\u1EC7c s\u1EBD \xEAm \u0111\u1EB9p.' : 'Theo quan ni\u1EC7m d\xE2n gian, hai b\u1EA1n kh\xE1c nhau \u1EDF m\u1ED9t v\xE0i y\u1EBFu t\u1ED1 tu\u1ED5i t\xE1c, n\xEAn \u0111\xF4i khi suy ngh\u0129 v\xE0 c\xE1ch l\xE0m ch\u01B0a c\xF9ng nh\u1ECBp. Nhi\u1EC1u c\u1EB7p \u0111\xF4i nh\u01B0 v\u1EADy v\u1EABn r\u1EA5t h\u1EA1nh ph\xFAc nh\u1EDD bi\u1EBFt l\u1EAFng nghe v\xE0 nh\u01B0\u1EDDng nh\u1ECBn. N\u1EBFu ch\u1ECDn ng\xE0y c\u01B0\u1EDBi, h\xE3y ch\u1ECDn ng\xE0y h\u1EE3p c\u1EA3 hai tu\u1ED5i \u0111\u1EC3 th\xEAm y\xEAn t\xE2m.';
};
var CompatDeep_instance;
function CompatDeep_getInstance() {
  if (CompatDeep_instance == null)
    new CompatDeep();
  return CompatDeep_instance;
}
function Result(percent, verdict, lunarA, lunarB) {
  this.wj_1 = percent;
  this.xj_1 = verdict;
  this.yj_1 = lunarA;
  this.zj_1 = lunarB;
}
protoOf(Result).toString = function () {
  return 'Result(percent=' + this.wj_1 + ', verdict=' + this.xj_1 + ', lunarA=' + this.yj_1 + ', lunarB=' + this.zj_1 + ')';
};
protoOf(Result).hashCode = function () {
  var result = this.wj_1;
  result = imul_0(result, 31) + getStringHashCode(this.xj_1) | 0;
  result = imul_0(result, 31) + this.yj_1 | 0;
  result = imul_0(result, 31) + this.zj_1 | 0;
  return result;
};
protoOf(Result).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof Result))
    return false;
  var tmp0_other_with_cast = other instanceof Result ? other : THROW_CCE();
  if (!(this.wj_1 === tmp0_other_with_cast.wj_1))
    return false;
  if (!(this.xj_1 === tmp0_other_with_cast.xj_1))
    return false;
  if (!(this.yj_1 === tmp0_other_with_cast.yj_1))
    return false;
  if (!(this.zj_1 === tmp0_other_with_cast.zj_1))
    return false;
  return true;
};
function person($this, gender, day, month, year, hour) {
  var tmp;
  switch (gender) {
    case 'NAM':
      tmp = Gender_NAM_getInstance();
      break;
    case 'NU':
      tmp = Gender_NU_getInstance();
      break;
    default:
      return null;
  }
  var g = tmp;
  if (!(1901 <= year ? year <= 2099 : false) || !(1 <= month ? month <= 12 : false) || !(1 <= day ? day <= Almanac_getInstance().qb(month, year) : false) || !(0 <= hour ? hour <= 11 : false))
    return null;
  return new PersonFull('', g, new SolarDate(day, month, year), hour);
}
function error_0($this, msg) {
  return '{"error":' + ChartJson_instance.y8(msg) + '}';
}
function CompatJson() {
}
protoOf(CompatJson).ak = function (genderA, dayA, monthA, yearA, hourA, genderB, dayB, monthB, yearB, hourB, viewYear) {
  return this.bk('DOI', genderA, dayA, monthA, yearA, hourA, genderB, dayB, monthB, yearB, hourB, viewYear);
};
protoOf(CompatJson).bk = function (mode, genderA, dayA, monthA, yearA, hourA, genderB, dayB, monthB, yearB, hourB, viewYear) {
  if (!(mode === 'DOI') && !(mode === 'CHAMECON'))
    return error_0(this, 'Ch\u1EBF \u0111\u1ED9 gh\xE9p kh\xF4ng h\u1EE3p l\u1EC7');
  var tmp0_elvis_lhs = person(this, genderA, dayA, monthA, yearA, hourA);
  var tmp;
  if (tmp0_elvis_lhs == null) {
    return error_0(this, 'Th\xF4ng tin ng\u01B0\u1EDDi th\u1EE9 nh\u1EA5t kh\xF4ng h\u1EE3p l\u1EC7');
  } else {
    tmp = tmp0_elvis_lhs;
  }
  var a = tmp;
  var tmp1_elvis_lhs = person(this, genderB, dayB, monthB, yearB, hourB);
  var tmp_0;
  if (tmp1_elvis_lhs == null) {
    return error_0(this, 'Th\xF4ng tin ng\u01B0\u1EDDi th\u1EE9 hai kh\xF4ng h\u1EE3p l\u1EC7');
  } else {
    tmp_0 = tmp1_elvis_lhs;
  }
  var b = tmp_0;
  if (!(1901 <= viewYear ? viewYear <= 2099 : false))
    return error_0(this, 'N\u0103m xem kh\xF4ng h\u1EE3p l\u1EC7');
  var tmp_1;
  if (mode === 'DOI') {
    tmp_1 = this.ck(a, b, viewYear);
  } else {
    // Inline function 'kotlin.let' call
    // Inline function 'kotlin.contracts.contract' call
    // Inline function 'com.tuvi.core.CompatJson.scoreMode.<anonymous>' call
    var it = CompatParent_instance.ck(a, b, viewYear);
    tmp_1 = new Result(it.dk_1, it.ek_1, LunarCalendar_instance.fb(a.ri_1).kb_1, LunarCalendar_instance.fb(b.ri_1).kb_1);
  }
  var r = tmp_1;
  var conclusion = mode === 'DOI' ? CompatDeep_getInstance().vj(r.wj_1) : CompatParent_instance.vj(r.wj_1);
  var sb = new StringBuilder('{');
  sb.m5('"mode":').m5(ChartJson_instance.y8(mode));
  sb.m5(',"percent":').e6(r.wj_1);
  sb.m5(',"verdict":').m5(ChartJson_instance.y8(r.xj_1));
  sb.m5(',"conclusion":').m5(ChartJson_instance.y8(conclusion));
  sb.m5(',"yearA":').m5(ChartJson_instance.y8(CanChi_getInstance().v9(r.yj_1)));
  sb.m5(',"yearB":').m5(ChartJson_instance.y8(CanChi_getInstance().v9(r.zj_1)));
  return sb.n5(_Char___init__impl__6a9atx(125)).toString();
};
protoOf(CompatJson).ck = function (a, b, viewYear) {
  var la = LunarCalendar_instance.fb(a.ri_1).kb_1;
  var lb = LunarCalendar_instance.fb(b.ri_1).kb_1;
  var byYear = new CompatSection('Theo n\u0103m sinh', Compatibility_getInstance().ok(new Person(la, a.qi_1), new Person(lb, b.qi_1)).gk_1);
  var scored = listOfNotNull([byYear, CompatDeep_getInstance().jj(a, b), CompatDeep_getInstance().mj(a, b, viewYear)]);
  // Inline function 'kotlin.collections.sumOf' call
  var sum = 0;
  var tmp0_iterator = scored.g();
  while (tmp0_iterator.h()) {
    var element = tmp0_iterator.i();
    var tmp = sum;
    // Inline function 'com.tuvi.core.CompatJson.compute.<anonymous>' call
    sum = tmp + element.vi() | 0;
  }
  var tmp$ret$1 = sum;
  var tmp_0 = imul_0(tmp$ret$1, 100);
  // Inline function 'kotlin.collections.sumOf' call
  var sum_0 = 0;
  var tmp0_iterator_0 = scored.g();
  while (tmp0_iterator_0.h()) {
    var element_0 = tmp0_iterator_0.i();
    var tmp_1 = sum_0;
    // Inline function 'com.tuvi.core.CompatJson.compute.<anonymous>' call
    sum_0 = tmp_1 + element_0.dj() | 0;
  }
  var tmp$ret$3 = sum_0;
  var percent = tmp_0 / coerceAtLeast(tmp$ret$3, 1) | 0;
  var verdict = percent >= 75 ? 'R\u1EA5t h\u1EE3p' : percent >= 60 ? 'H\u1EE3p' : percent >= 45 ? 'B\xECnh th\u01B0\u1EDDng' : 'C\u1EA7n dung h\xF2a';
  return new Result(percent, verdict, la, lb);
};
var CompatJson_instance;
function CompatJson_getInstance() {
  return CompatJson_instance;
}
function Side(owner, palace, majors, borrowed, extras) {
  this.pk_1 = owner;
  this.qk_1 = palace;
  this.rk_1 = majors;
  this.sk_1 = borrowed;
  this.tk_1 = extras;
}
protoOf(Side).toString = function () {
  return 'Side(owner=' + this.pk_1 + ', palace=' + this.qk_1.toString() + ', majors=' + toString_1(this.rk_1) + ', borrowed=' + this.sk_1 + ', extras=' + toString_1(this.tk_1) + ')';
};
protoOf(Side).hashCode = function () {
  var result = getStringHashCode(this.pk_1);
  result = imul_0(result, 31) + this.qk_1.hashCode() | 0;
  result = imul_0(result, 31) + hashCode(this.rk_1) | 0;
  result = imul_0(result, 31) + getBooleanHashCode(this.sk_1) | 0;
  result = imul_0(result, 31) + hashCode(this.tk_1) | 0;
  return result;
};
protoOf(Side).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof Side))
    return false;
  var tmp0_other_with_cast = other instanceof Side ? other : THROW_CCE();
  if (!(this.pk_1 === tmp0_other_with_cast.pk_1))
    return false;
  if (!this.qk_1.equals(tmp0_other_with_cast.qk_1))
    return false;
  if (!equals(this.rk_1, tmp0_other_with_cast.rk_1))
    return false;
  if (!(this.sk_1 === tmp0_other_with_cast.sk_1))
    return false;
  if (!equals(this.tk_1, tmp0_other_with_cast.tk_1))
    return false;
  return true;
};
function Pair2(title, left, right, verdict, paragraphs) {
  this.uk_1 = title;
  this.vk_1 = left;
  this.wk_1 = right;
  this.xk_1 = verdict;
  this.yk_1 = paragraphs;
}
protoOf(Pair2).toString = function () {
  return 'Pair2(title=' + this.uk_1 + ', left=' + this.vk_1.toString() + ', right=' + this.wk_1.toString() + ', verdict=' + this.xk_1.toString() + ', paragraphs=' + toString_1(this.yk_1) + ')';
};
protoOf(Pair2).hashCode = function () {
  var result = getStringHashCode(this.uk_1);
  result = imul_0(result, 31) + this.vk_1.hashCode() | 0;
  result = imul_0(result, 31) + this.wk_1.hashCode() | 0;
  result = imul_0(result, 31) + this.xk_1.hashCode() | 0;
  result = imul_0(result, 31) + hashCode(this.yk_1) | 0;
  return result;
};
protoOf(Pair2).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof Pair2))
    return false;
  var tmp0_other_with_cast = other instanceof Pair2 ? other : THROW_CCE();
  if (!(this.uk_1 === tmp0_other_with_cast.uk_1))
    return false;
  if (!this.vk_1.equals(tmp0_other_with_cast.vk_1))
    return false;
  if (!this.wk_1.equals(tmp0_other_with_cast.wk_1))
    return false;
  if (!this.xk_1.equals(tmp0_other_with_cast.xk_1))
    return false;
  if (!equals(this.yk_1, tmp0_other_with_cast.yk_1))
    return false;
  return true;
};
function good($this, s) {
  var tmp0_safe_receiver = s.we_1;
  var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.fg_1;
  return (tmp1_elvis_lhs == null ? 0 : tmp1_elvis_lhs) >= 0;
}
function trait($this, s) {
  // Inline function 'kotlin.text.orEmpty' call
  var tmp0_safe_receiver = $this.zk_1.l1(s.ve_1);
  var tmp;
  if (tmp0_safe_receiver == null) {
    tmp = null;
  } else {
    // Inline function 'kotlin.let' call
    // Inline function 'kotlin.contracts.contract' call
    // Inline function 'com.tuvi.core.CompatPalaces.trait.<anonymous>' call
    tmp = good(CompatPalaces_getInstance(), s) ? tmp0_safe_receiver.d7_1 : tmp0_safe_receiver.e7_1;
  }
  var tmp0_elvis_lhs = tmp;
  return tmp0_elvis_lhs == null ? '' : tmp0_elvis_lhs;
}
function groupOf($this, name) {
  var tmp$ret$1;
  $l$block: {
    // Inline function 'kotlin.collections.firstOrNull' call
    var tmp0_iterator = $this.al_1.g();
    while (tmp0_iterator.h()) {
      var element = tmp0_iterator.i();
      // Inline function 'com.tuvi.core.CompatPalaces.groupOf.<anonymous>' call
      if (element.q8_1.f1(name)) {
        tmp$ret$1 = element;
        break $l$block;
      }
    }
    tmp$ret$1 = null;
  }
  return tmp$ret$1;
}
function side($this, owner, c, palaceName) {
  var p = c.gf(palaceName);
  var borrowed = p.pj().l();
  var majors = borrowed ? c.fl(p).pj() : p.pj();
  // Inline function 'kotlin.collections.filter' call
  // Inline function 'kotlin.collections.filterTo' call
  var this_0 = p.gl();
  var destination = ArrayList_init_$Create$();
  var tmp0_iterator = this_0.g();
  while (tmp0_iterator.h()) {
    var element = tmp0_iterator.i();
    // Inline function 'com.tuvi.core.CompatPalaces.side.<anonymous>' call
    if (startsWith(element.ve_1, 'H\xF3a ') || CompatPalaces_getInstance().cl_1.f1(element.ve_1) || CompatPalaces_getInstance().dl_1.f1(element.ve_1) || CompatPalaces_getInstance().el_1.f1(element.ve_1) || element.ve_1 === 'L\u1ED9c T\u1ED3n') {
      destination.e(element);
    }
  }
  var extras = destination;
  return new Side(owner, p, majors, borrowed, extras);
}
function compare_0($this, title, l, r, leftIsWish, fixed) {
  // Inline function 'kotlin.collections.mutableListOf' call
  var ps = ArrayList_init_$Create$();
  var borrowNote = CompatPalaces$compare$lambda;
  var tmp;
  if (leftIsWish) {
    switch (l.qk_1.qc_1) {
      case 'Phu Th\xEA':
        tmp = 'M\u1EABu ng\u01B0\u1EDDi ' + l.pk_1 + ' h\u01B0\u1EDBng t\u1EDBi';
        break;
      case 'T\u1EED T\u1EE9c':
        tmp = 'Ng\u01B0\u1EDDi con ' + l.pk_1 + ' mong m\u1ECFi';
        break;
      case 'Ph\u1EE5 M\u1EABu':
        tmp = 'H\xECnh \u1EA3nh cha m\u1EB9 trong l\xF2ng ' + l.pk_1;
        break;
      default:
        tmp = 'Cung ' + l.qk_1.qc_1 + ' c\u1EE7a ' + l.pk_1;
        break;
    }
  } else {
    tmp = 'T\xEDnh c\xE1ch c\u1EE7a ' + l.pk_1;
  }
  var lHead = tmp;
  // Inline function 'kotlin.collections.plusAssign' call
  var tmp_0 = 'Cung ' + l.qk_1.qc_1 + ' (' + l.qk_1.yc() + ') c\xF3 ' + compare$majorsText(l) + borrowNote(l);
  // Inline function 'kotlin.takeIf' call
  var this_0 = compare$traits(l);
  // Inline function 'kotlin.contracts.contract' call
  var tmp_1;
  // Inline function 'com.tuvi.core.CompatPalaces.compare.<anonymous>' call
  // Inline function 'kotlin.text.isNotEmpty' call
  if (charSequenceLength(this_0) > 0) {
    tmp_1 = this_0;
  } else {
    tmp_1 = null;
  }
  var tmp1_safe_receiver = tmp_1;
  var tmp_2;
  if (tmp1_safe_receiver == null) {
    tmp_2 = null;
  } else {
    // Inline function 'kotlin.let' call
    // Inline function 'kotlin.contracts.contract' call
    // Inline function 'com.tuvi.core.CompatPalaces.compare.<anonymous>' call
    tmp_2 = ': ' + tmp1_safe_receiver + '.';
  }
  var tmp2_elvis_lhs = tmp_2;
  var element = to(lHead, tmp_0 + (tmp2_elvis_lhs == null ? '.' : tmp2_elvis_lhs) + compare$palaceLines(l));
  ps.e(element);
  // Inline function 'kotlin.collections.plusAssign' call
  var tmp_3 = 'T\xEDnh c\xE1ch c\u1EE7a ' + r.pk_1;
  var tmp_4 = 'Cung M\u1EC7nh (' + r.qk_1.yc() + ') c\xF3 ' + compare$majorsText(r) + borrowNote(r);
  // Inline function 'kotlin.takeIf' call
  var this_1 = compare$traits(r);
  // Inline function 'kotlin.contracts.contract' call
  var tmp_5;
  // Inline function 'com.tuvi.core.CompatPalaces.compare.<anonymous>' call
  // Inline function 'kotlin.text.isNotEmpty' call
  if (charSequenceLength(this_1) > 0) {
    tmp_5 = this_1;
  } else {
    tmp_5 = null;
  }
  var tmp3_safe_receiver = tmp_5;
  var tmp_6;
  if (tmp3_safe_receiver == null) {
    tmp_6 = null;
  } else {
    // Inline function 'kotlin.let' call
    // Inline function 'kotlin.contracts.contract' call
    // Inline function 'com.tuvi.core.CompatPalaces.compare.<anonymous>' call
    tmp_6 = ': ' + tmp3_safe_receiver + '.';
  }
  var tmp4_elvis_lhs = tmp_6;
  var element_0 = to(tmp_3, tmp_4 + (tmp4_elvis_lhs == null ? '.' : tmp4_elvis_lhs) + compare$palaceLines(r));
  ps.e(element_0);
  // Inline function 'kotlin.collections.mutableListOf' call
  var evid = ArrayList_init_$Create$();
  // Inline function 'kotlin.collections.map' call
  var this_2 = l.rk_1;
  // Inline function 'kotlin.collections.mapTo' call
  var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_2, 10));
  var tmp0_iterator = this_2.g();
  while (tmp0_iterator.h()) {
    var item = tmp0_iterator.i();
    // Inline function 'com.tuvi.core.CompatPalaces.compare.<anonymous>' call
    var tmp$ret$12 = item.ve_1;
    destination.e(tmp$ret$12);
  }
  var tmp_7 = destination;
  // Inline function 'kotlin.collections.map' call
  var this_3 = r.rk_1;
  // Inline function 'kotlin.collections.mapTo' call
  var destination_0 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_3, 10));
  var tmp0_iterator_0 = this_3.g();
  while (tmp0_iterator_0.h()) {
    var item_0 = tmp0_iterator_0.i();
    // Inline function 'com.tuvi.core.CompatPalaces.compare.<anonymous>' call
    var tmp$ret$15 = item_0.ve_1;
    destination_0.e(tmp$ret$15);
  }
  var common = intersect(tmp_7, toSet_0(destination_0));
  // Inline function 'kotlin.collections.isNotEmpty' call
  if (!common.l()) {
    // Inline function 'kotlin.collections.plusAssign' call
    var element_1 = 'Tr\xF9ng ch\xEDnh tinh ' + joinToString_0(common) + ': \u0111i\u1EC1u ' + (leftIsWish ? l.pk_1 + ' mong' : l.pk_1 + ' c\xF3') + ' c\u0169ng ch\xEDnh l\xE0 \u0111i\u1EC1u ' + r.pk_1 + ' c\xF3.';
    evid.e(element_1);
  }
  // Inline function 'kotlin.collections.mapNotNull' call
  // Inline function 'kotlin.collections.mapNotNullTo' call
  var this_4 = l.rk_1;
  var destination_1 = ArrayList_init_$Create$();
  // Inline function 'kotlin.collections.forEach' call
  var tmp0_iterator_1 = this_4.g();
  while (tmp0_iterator_1.h()) {
    var element_2 = tmp0_iterator_1.i();
    // Inline function 'kotlin.collections.mapNotNullTo.<anonymous>' call
    // Inline function 'com.tuvi.core.CompatPalaces.compare.<anonymous>' call
    var tmp0_safe_receiver = groupOf(CompatPalaces_getInstance(), element_2.ve_1);
    if (tmp0_safe_receiver == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      // Inline function 'kotlin.contracts.contract' call
      destination_1.e(tmp0_safe_receiver);
    }
  }
  var gl = distinct(destination_1);
  // Inline function 'kotlin.collections.mapNotNull' call
  // Inline function 'kotlin.collections.mapNotNullTo' call
  var this_5 = r.rk_1;
  var destination_2 = ArrayList_init_$Create$();
  // Inline function 'kotlin.collections.forEach' call
  var tmp0_iterator_2 = this_5.g();
  while (tmp0_iterator_2.h()) {
    var element_3 = tmp0_iterator_2.i();
    // Inline function 'kotlin.collections.mapNotNullTo.<anonymous>' call
    // Inline function 'com.tuvi.core.CompatPalaces.compare.<anonymous>' call
    var tmp0_safe_receiver_0 = groupOf(CompatPalaces_getInstance(), element_3.ve_1);
    if (tmp0_safe_receiver_0 == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      // Inline function 'kotlin.contracts.contract' call
      destination_2.e(tmp0_safe_receiver_0);
    }
  }
  var gr = distinct(destination_2);
  var sameG = intersect(gl, toSet_0(gr));
  // Inline function 'kotlin.collections.isNotEmpty' call
  if (!sameG.l()) {
    // Inline function 'kotlin.collections.plusAssign' call
    var element_4 = 'C\xF9ng nh\xF3m sao ' + joinToString_0(sameG, VOID, VOID, VOID, VOID, VOID, CompatPalaces$compare$lambda_0) + ' (' + first(sameG).r8_1 + '): c\xF9ng nh\u1ECBp t\xEDnh c\xE1ch, d\u1EC5 hi\u1EC3u nhau.';
    evid.e(element_4);
  } else {
    var tmp_8;
    // Inline function 'kotlin.collections.isNotEmpty' call
    if (!gl.l()) {
      // Inline function 'kotlin.collections.isNotEmpty' call
      tmp_8 = !gr.l();
    } else {
      tmp_8 = false;
    }
    if (tmp_8) {
      // Inline function 'kotlin.collections.plusAssign' call
      var element_5 = 'Nh\xF3m ' + first_0(gl).p8_1 + ' (' + first_0(gl).r8_1 + ') g\u1EB7p nh\xF3m ' + first_0(gr).p8_1 + ' (' + first_0(gr).r8_1 + '): kh\xE1c nh\u1ECBp, b\u1ED5 sung cho nhau n\u1EBFu bi\u1EBFt nh\u01B0\u1EDDng.';
      evid.e(element_5);
    }
  }
  // Inline function 'kotlin.collections.mapNotNull' call
  // Inline function 'kotlin.collections.mapNotNullTo' call
  var this_6 = l.rk_1;
  var destination_3 = ArrayList_init_$Create$();
  // Inline function 'kotlin.collections.forEach' call
  var tmp0_iterator_3 = this_6.g();
  while (tmp0_iterator_3.h()) {
    var element_6 = tmp0_iterator_3.i();
    // Inline function 'kotlin.collections.mapNotNullTo.<anonymous>' call
    // Inline function 'com.tuvi.core.CompatPalaces.compare.<anonymous>' call
    var tmp0_safe_receiver_1 = element_6.rj().ni_1;
    var tmp_9;
    if (tmp0_safe_receiver_1 == null) {
      tmp_9 = null;
    } else {
      // Inline function 'kotlin.let' call
      // Inline function 'kotlin.contracts.contract' call
      // Inline function 'com.tuvi.core.CompatPalaces.compare.<anonymous>.<anonymous>' call
      tmp_9 = to(element_6, tmp0_safe_receiver_1);
    }
    var tmp0_safe_receiver_2 = tmp_9;
    if (tmp0_safe_receiver_2 == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      // Inline function 'kotlin.contracts.contract' call
      destination_3.e(tmp0_safe_receiver_2);
    }
  }
  var el = destination_3;
  // Inline function 'kotlin.collections.mapNotNull' call
  // Inline function 'kotlin.collections.mapNotNullTo' call
  var this_7 = r.rk_1;
  var destination_4 = ArrayList_init_$Create$();
  // Inline function 'kotlin.collections.forEach' call
  var tmp0_iterator_4 = this_7.g();
  while (tmp0_iterator_4.h()) {
    var element_7 = tmp0_iterator_4.i();
    // Inline function 'kotlin.collections.mapNotNullTo.<anonymous>' call
    // Inline function 'com.tuvi.core.CompatPalaces.compare.<anonymous>' call
    var tmp0_safe_receiver_3 = element_7.rj().ni_1;
    var tmp_10;
    if (tmp0_safe_receiver_3 == null) {
      tmp_10 = null;
    } else {
      // Inline function 'kotlin.let' call
      // Inline function 'kotlin.contracts.contract' call
      // Inline function 'com.tuvi.core.CompatPalaces.compare.<anonymous>.<anonymous>' call
      tmp_10 = to(element_7, tmp0_safe_receiver_3);
    }
    var tmp0_safe_receiver_4 = tmp_10;
    if (tmp0_safe_receiver_4 == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      // Inline function 'kotlin.contracts.contract' call
      destination_4.e(tmp0_safe_receiver_4);
    }
  }
  var er = destination_4;
  // Inline function 'kotlin.collections.flatMap' call
  // Inline function 'kotlin.collections.flatMapTo' call
  var destination_5 = ArrayList_init_$Create$();
  var tmp0_iterator_5 = el.g();
  while (tmp0_iterator_5.h()) {
    var element_8 = tmp0_iterator_5.i();
    // Inline function 'com.tuvi.core.CompatPalaces.compare.<anonymous>' call
    var sl = element_8.f7();
    var xl = element_8.g7();
    // Inline function 'kotlin.collections.map' call
    // Inline function 'kotlin.collections.mapTo' call
    var destination_6 = ArrayList_init_$Create$_0(collectionSizeOrDefault(er, 10));
    var tmp0_iterator_6 = er.g();
    while (tmp0_iterator_6.h()) {
      var item_1 = tmp0_iterator_6.i();
      // Inline function 'com.tuvi.core.CompatPalaces.compare.<anonymous>.<anonymous>' call
      var sr = item_1.f7();
      var xr = item_1.g7();
      var tmp$ret$42 = to(new Triple(sl, sr, compare$ok(xl, xr)), sl.ve_1 + ' (' + xl.tb_1 + ') \u2013 ' + sr.ve_1 + ' (' + xr.tb_1 + '): ' + compare$rel(xl, xr));
      destination_6.e(tmp$ret$42);
    }
    var list = destination_6;
    addAll(destination_5, list);
  }
  var elPairs = destination_5;
  // Inline function 'kotlin.collections.isNotEmpty' call
  if (!elPairs.l()) {
    var tmp$ret$49;
    $l$block_0: {
      // Inline function 'kotlin.collections.any' call
      var tmp_11;
      if (isInterface(elPairs, Collection)) {
        tmp_11 = elPairs.l();
      } else {
        tmp_11 = false;
      }
      if (tmp_11) {
        tmp$ret$49 = false;
        break $l$block_0;
      }
      var tmp0_iterator_7 = elPairs.g();
      while (tmp0_iterator_7.h()) {
        var element_9 = tmp0_iterator_7.i();
        // Inline function 'com.tuvi.core.CompatPalaces.compare.<anonymous>' call
        if (element_9.d7_1.r8_1) {
          tmp$ret$49 = true;
          break $l$block_0;
        }
      }
      tmp$ret$49 = false;
    }
    var anyOk = tmp$ret$49;
    // Inline function 'kotlin.collections.plusAssign' call
    var element_10 = 'Ng\u0169 h\xE0nh sao: ' + joinToString_0(elPairs, '; ', VOID, VOID, VOID, VOID, CompatPalaces$compare$lambda_1) + (anyOk ? '. C\xF3 c\u1EB7p sao t\u01B0\u01A1ng sinh/t\u01B0\u01A1ng h\xF2a n\xEAn hai cung v\u1EABn n\u1ED1i \u0111\u01B0\u1EE3c v\u1EDBi nhau.' : '. Kh\xF4ng c\xF3 c\u1EB7p sao n\xE0o t\u01B0\u01A1ng sinh, c\u1EA7n dung h\xF2a.');
    evid.e(element_10);
  }
  var tmp$ret$51;
  $l$block_1: {
    // Inline function 'kotlin.collections.count' call
    var this_8 = l.rk_1;
    var tmp_12;
    if (isInterface(this_8, Collection)) {
      tmp_12 = this_8.l();
    } else {
      tmp_12 = false;
    }
    if (tmp_12) {
      tmp$ret$51 = 0;
      break $l$block_1;
    }
    var count = 0;
    var tmp0_iterator_8 = this_8.g();
    while (tmp0_iterator_8.h()) {
      var element_11 = tmp0_iterator_8.i();
      // Inline function 'com.tuvi.core.CompatPalaces.compare.<anonymous>' call
      if (good(CompatPalaces_getInstance(), element_11)) {
        count = count + 1 | 0;
        checkCountOverflow(count);
      }
    }
    tmp$ret$51 = count;
  }
  var brightL = tmp$ret$51;
  var tmp$ret$53;
  $l$block_2: {
    // Inline function 'kotlin.collections.count' call
    var this_9 = r.rk_1;
    var tmp_13;
    if (isInterface(this_9, Collection)) {
      tmp_13 = this_9.l();
    } else {
      tmp_13 = false;
    }
    if (tmp_13) {
      tmp$ret$53 = 0;
      break $l$block_2;
    }
    var count_0 = 0;
    var tmp0_iterator_9 = this_9.g();
    while (tmp0_iterator_9.h()) {
      var element_12 = tmp0_iterator_9.i();
      // Inline function 'com.tuvi.core.CompatPalaces.compare.<anonymous>' call
      if (good(CompatPalaces_getInstance(), element_12)) {
        count_0 = count_0 + 1 | 0;
        checkCountOverflow(count_0);
      }
    }
    tmp$ret$53 = count_0;
  }
  var brightR = tmp$ret$53;
  var tmp_14;
  // Inline function 'kotlin.collections.isNotEmpty' call
  if (!l.rk_1.l()) {
    // Inline function 'kotlin.collections.isNotEmpty' call
    tmp_14 = !r.rk_1.l();
  } else {
    tmp_14 = false;
  }
  if (tmp_14) {
    // Inline function 'kotlin.collections.plusAssign' call
    var element_13 = brightL === l.rk_1.j() && brightR === r.rk_1.j() ? 'Ch\xEDnh tinh hai b\xEAn \u0111\u1EC1u s\xE1ng (mi\u1EBFu, v\u01B0\u1EE3ng, \u0111\u1EAFc ho\u1EB7c b\xECnh): n\xE9t t\u1ED1t c\u1EE7a sao ph\xE1t huy r\xF5.' : brightL === 0 && brightR === 0 ? 'Ch\xEDnh tinh hai b\xEAn \u0111\u1EC1u k\xE9m s\xE1ng: n\xE9t t\u1ED1t c\u1EE7a sao b\u1ECB gi\u1EA3m, c\xE0ng c\u1EA7n s\u1EF1 c\u1ED1 g\u1EAFng c\u1EE7a c\u1EA3 hai.' : '\u0110\u1ED9 s\xE1ng ch\xEDnh tinh hai b\xEAn kh\xF4ng \u0111\u1EC1u: b\xEAn s\xE1ng h\u01A1n n\xEAn ch\u1EE7 \u0111\u1ED9ng d\u1EABn d\u1EAFt, b\xEAn kia h\u1ED7 tr\u1EE3.';
    evid.e(element_13);
  }
  // Inline function 'kotlin.collections.isNotEmpty' call
  if (!evid.l()) {
    // Inline function 'kotlin.collections.plusAssign' call
    var element_14 = to('So s\xE1nh v\xE0 d\u1EABn ch\u1EE9ng', joinToString_0(evid, ' '));
    ps.e(element_14);
  }
  var ex = listOfNotNull([compare$extrasText(l, 'Cung ' + l.qk_1.qc_1 + ' c\u1EE7a ' + l.pk_1), compare$extrasText(r, 'Cung M\u1EC7nh c\u1EE7a ' + r.pk_1)]);
  // Inline function 'kotlin.collections.isNotEmpty' call
  if (!ex.l()) {
    // Inline function 'kotlin.collections.plusAssign' call
    var element_15 = to('Ph\u1EE5 tinh \u0111\xE1ng ch\xFA \xFD', joinToString_0(ex, ' '));
    ps.e(element_15);
  }
  var tmp_15;
  // Inline function 'kotlin.collections.isNotEmpty' call
  if (!common.l()) {
    tmp_15 = 2;
  } else {
    tmp_15 = 0;
  }
  var tmp_16 = tmp_15;
  var tmp_17;
  // Inline function 'kotlin.collections.isNotEmpty' call
  if (!sameG.l()) {
    tmp_17 = 1;
  } else {
    tmp_17 = 0;
  }
  var tmp_18 = tmp_16 + tmp_17 | 0;
  var tmp_19;
  var tmp$ret$61;
  $l$block_4: {
    // Inline function 'kotlin.collections.any' call
    var tmp_20;
    if (isInterface(elPairs, Collection)) {
      tmp_20 = elPairs.l();
    } else {
      tmp_20 = false;
    }
    if (tmp_20) {
      tmp$ret$61 = false;
      break $l$block_4;
    }
    var tmp0_iterator_10 = elPairs.g();
    while (tmp0_iterator_10.h()) {
      var element_16 = tmp0_iterator_10.i();
      // Inline function 'com.tuvi.core.CompatPalaces.compare.<anonymous>' call
      if (element_16.d7_1.r8_1) {
        tmp$ret$61 = true;
        break $l$block_4;
      }
    }
    tmp$ret$61 = false;
  }
  if (tmp$ret$61) {
    tmp_19 = 1;
  } else {
    tmp_19 = 0;
  }
  var score = tmp_18 + tmp_19 | 0;
  var verdict = fixed == null ? l.rk_1.l() || r.rk_1.l() ? Verdict_BINH_getInstance() : score >= 2 ? Verdict_TOT_getInstance() : score === 1 ? Verdict_BINH_getInstance() : Verdict_XAU_getInstance() : fixed;
  // Inline function 'kotlin.collections.plusAssign' call
  var tmp_21;
  switch (verdict.p1_1) {
    case 0:
      tmp_21 = leftIsWish ? r.pk_1 + ' kh\xE1 g\u1EA7n v\u1EDBi h\xECnh m\u1EABu trong cung ' + l.qk_1.qc_1 + ' c\u1EE7a ' + l.pk_1 + ': d\u1EC5 c\xF3 c\u1EA3m gi\xE1c "\u0111\xFAng ng\u01B0\u1EDDi".' : 'Hai t\xEDnh c\xE1ch h\xF2a h\u1EE3p, d\u1EC5 hi\u1EC3u v\xE0 \u0111\u1ED3ng l\xF2ng.';
      break;
    case 1:
      tmp_21 = leftIsWish ? r.pk_1 + ' gi\u1ED1ng h\xECnh m\u1EABu \u1EDF m\u1ED9t v\xE0i n\xE9t; ph\u1EA7n c\xF2n l\u1EA1i c\u1EA7n th\u1EDDi gian t\xECm hi\u1EC3u nhau.' : 'Hai t\xEDnh c\xE1ch c\xF3 ch\u1ED7 gi\u1ED1ng, ch\u1ED7 kh\xE1c; bi\u1EBFt l\u1EAFng nghe th\xEC b\u1ED5 sung t\u1ED1t cho nhau.';
      break;
    case 2:
      tmp_21 = leftIsWish ? r.pk_1 + ' kh\xE1c h\xECnh m\u1EABu ' + l.pk_1 + ' h\xECnh dung: chuy\u1EC7n n\xE0y r\u1EA5t b\xECnh th\u01B0\u1EDDng, ch\u1EC9 c\u1EA7n ' + l.pk_1 + ' nh\xECn nh\u1EADn \u0111\xFAng con ng\u01B0\u1EDDi th\u1EADt c\u1EE7a ' + r.pk_1 + ' v\xE0 n\xF3i r\xF5 mong mu\u1ED1n c\u1EE7a m\xECnh.' : 'Hai t\xEDnh c\xE1ch kh\xE1c nhau kh\xE1 r\xF5: n\xEAn chia r\xF5 vi\u1EC7c ai lo, ai quy\u1EBFt v\xE0 t\xF4n tr\u1ECDng c\xE1ch l\xE0m c\u1EE7a nhau.';
      break;
    default:
      noWhenBranchMatchedException();
      break;
  }
  var element_17 = to('Nh\u1EADn \u0111\u1ECBnh', tmp_21);
  ps.e(element_17);
  return new Pair2(title, l, r, verdict, ps);
}
function compare$default($this, title, l, r, leftIsWish, fixed, $super) {
  fixed = fixed === VOID ? null : fixed;
  return compare_0($this, title, l, r, leftIsWish, fixed);
}
function scored($this, x, palace, y, px, py) {
  return CompatDeep_getInstance().nj(x, palace, y, px.pi_1, py.pi_1, '').bj_1;
}
function compare$majorsText(s) {
  var tmp;
  if (s.rk_1.l()) {
    tmp = 'kh\xF4ng c\xF3 ch\xEDnh tinh';
  } else {
    tmp = joinToString_0(s.rk_1, ', ', VOID, VOID, VOID, VOID, CompatPalaces$compare$majorsText$lambda);
  }
  return tmp;
}
function compare$traits(s) {
  // Inline function 'kotlin.collections.filter' call
  // Inline function 'kotlin.collections.map' call
  var this_0 = s.rk_1;
  // Inline function 'kotlin.collections.mapTo' call
  var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
  var tmp0_iterator = this_0.g();
  while (tmp0_iterator.h()) {
    var item = tmp0_iterator.i();
    // Inline function 'com.tuvi.core.CompatPalaces.compare.traits.<anonymous>' call
    var tmp$ret$0 = trait(CompatPalaces_getInstance(), item);
    destination.e(tmp$ret$0);
  }
  // Inline function 'kotlin.collections.filterTo' call
  var destination_0 = ArrayList_init_$Create$();
  var tmp0_iterator_0 = destination.g();
  while (tmp0_iterator_0.h()) {
    var element = tmp0_iterator_0.i();
    // Inline function 'com.tuvi.core.CompatPalaces.compare.traits.<anonymous>' call
    // Inline function 'kotlin.text.isNotEmpty' call
    if (charSequenceLength(element) > 0) {
      destination_0.e(element);
    }
  }
  return joinToString_0(destination_0, '; ');
}
function compare$palaceLines(s) {
  // Inline function 'kotlin.let' call
  // Inline function 'kotlin.collections.filter' call
  // Inline function 'kotlin.collections.map' call
  var this_0 = s.rk_1;
  // Inline function 'kotlin.collections.mapTo' call
  var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
  var tmp0_iterator = this_0.g();
  while (tmp0_iterator.h()) {
    var item = tmp0_iterator.i();
    // Inline function 'com.tuvi.core.CompatPalaces.compare.palaceLines.<anonymous>' call
    var tmp$ret$0 = CompatStarTexts_getInstance().kl(item.ve_1, s.qk_1.qc_1, good(CompatPalaces_getInstance(), item));
    destination.e(tmp$ret$0);
  }
  // Inline function 'kotlin.collections.filterTo' call
  var destination_0 = ArrayList_init_$Create$();
  var tmp0_iterator_0 = destination.g();
  while (tmp0_iterator_0.h()) {
    var element = tmp0_iterator_0.i();
    // Inline function 'com.tuvi.core.CompatPalaces.compare.palaceLines.<anonymous>' call
    // Inline function 'kotlin.text.isNotEmpty' call
    if (charSequenceLength(element) > 0) {
      destination_0.e(element);
    }
  }
  // Inline function 'kotlin.contracts.contract' call
  // Inline function 'com.tuvi.core.CompatPalaces.compare.palaceLines.<anonymous>' call
  var it = joinToString_0(destination_0, ' ');
  var tmp;
  // Inline function 'kotlin.text.isEmpty' call
  if (charSequenceLength(it) === 0) {
    tmp = '';
  } else {
    tmp = ' ' + it;
  }
  return tmp;
}
function compare$rel(xl, xr) {
  return xl.equals(xr) ? 'c\xF9ng h\xE0nh ' + xl.tb_1 + ', t\u01B0\u01A1ng h\xF2a' : xl.ub(xr) ? xl.tb_1 + ' sinh ' + xr.tb_1 : xr.ub(xl) ? xr.tb_1 + ' sinh ' + xl.tb_1 : xl.tb_1 + ' v\xE0 ' + xr.tb_1 + ' kh\u1EAFc nhau';
}
function compare$ok(xl, xr) {
  return xl.equals(xr) || xl.ub(xr) || xr.ub(xl);
}
function compare$extrasText(s, where) {
  if (s.tk_1.l())
    return null;
  var tmp = where + ' c\xF3 ';
  return tmp + joinToString_0(s.tk_1, '; ', VOID, VOID, VOID, VOID, CompatPalaces$compare$extrasText$lambda) + '.';
}
function json$_anonymous_$side_jvd5pm(s) {
  // Inline function 'kotlin.text.buildString' call
  // Inline function 'kotlin.contracts.contract' call
  // Inline function 'kotlin.apply' call
  var this_0 = StringBuilder_init_$Create$_0();
  // Inline function 'kotlin.contracts.contract' call
  // Inline function 'com.tuvi.core.CompatPalaces.json.<anonymous>$side.<anonymous>' call
  this_0.m5('{"owner":').m5(ChartJson_instance.y8(s.pk_1));
  this_0.m5(',"palace":').m5(ChartJson_instance.y8(s.qk_1.qc_1));
  this_0.m5(',"chi":').m5(ChartJson_instance.y8(s.qk_1.yc()));
  this_0.m5(',"borrowed":').d6(s.sk_1);
  var tmp = this_0.m5(',"majors":');
  tmp.m5(joinToString_0(s.rk_1, ',', '[', ']', VOID, VOID, CompatPalaces$json$_anonymous_$side$lambda_e6vz6k));
  var tmp_0 = this_0.m5(',"extras":');
  tmp_0.m5(joinToString_0(s.tk_1, ',', '[', ']', VOID, VOID, CompatPalaces$json$_anonymous_$side$lambda_e6vz6k_0));
  this_0.n5(_Char___init__impl__6a9atx(125));
  return this_0.toString();
}
function CompatPalaces$compare$lambda(s) {
  return s.sk_1 ? ' (cung v\xF4 ch\xEDnh di\u1EC7u, m\u01B0\u1EE3n sao cung \u0111\u1ED1i di\u1EC7n)' : '';
}
function CompatPalaces$compare$lambda_0(it) {
  return it.p8_1;
}
function CompatPalaces$compare$lambda_1(it) {
  return it.e7_1;
}
function CompatPalaces$json$lambda(it) {
  return '{"h":' + ChartJson_instance.y8(it.d7_1) + ',"t":' + ChartJson_instance.y8(it.e7_1) + '}';
}
function CompatPalaces$compare$majorsText$lambda(it) {
  return it.zf();
}
function CompatPalaces$compare$extrasText$lambda(it) {
  var tmp0_elvis_lhs = CompatPalaces_getInstance().bl_1.l1(it.ve_1);
  var tmp;
  if (tmp0_elvis_lhs == null) {
    // Inline function 'kotlin.text.replaceFirstChar' call
    var this_0 = removeSuffix(it.rj().oi_1, '.');
    var tmp_0;
    // Inline function 'kotlin.text.isNotEmpty' call
    if (charSequenceLength(this_0) > 0) {
      // Inline function 'com.tuvi.core.CompatPalaces.compare.extrasText.<anonymous>.<anonymous>' call
      // Inline function 'kotlin.text.lowercase' call
      var this_1 = charSequenceGet(this_0, 0);
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      var tmp$ret$4 = toString(this_1).toLowerCase();
      var tmp_1 = toString_1(tmp$ret$4);
      // Inline function 'kotlin.text.substring' call
      // Inline function 'kotlin.js.asDynamic' call
      tmp_0 = tmp_1 + this_0.substring(1);
    } else {
      tmp_0 = this_0;
    }
    tmp = tmp_0;
  } else {
    tmp = tmp0_elvis_lhs;
  }
  return it.ve_1 + ' (' + tmp + ')';
}
function CompatPalaces$json$_anonymous_$side$lambda_e6vz6k(it) {
  return '{"label":' + ChartJson_instance.y8(it.zf()) + ',"good":' + good(CompatPalaces_getInstance(), it) + '}';
}
function CompatPalaces$json$_anonymous_$side$lambda_e6vz6k_0(it) {
  return '{"name":' + ChartJson_instance.y8(it.ve_1) + ',"kind":' + ChartJson_instance.y8(it.ag().o1_1) + '}';
}
function CompatPalaces() {
  CompatPalaces_instance = this;
  this.zk_1 = mapOf([to('T\u1EED Vi', to('\u0111\u0129nh \u0111\u1EA1c, c\xF3 uy, \u0111\xE1ng tin c\u1EADy, th\xEDch lo toan vi\u1EC7c l\u1EDBn', 't\u1EF1 tr\u1ECDng cao, th\xEDch l\xE0m ch\u1EE7, c\u1EA7n \u0111\u01B0\u1EE3c t\xF4n tr\u1ECDng')), to('Thi\xEAn C\u01A1', to('th\xF4ng minh, kh\xE9o l\xE9o, chu \u0111\xE1o, nhanh hi\u1EC3u \xFD ng\u01B0\u1EDDi kh\xE1c', 'hay lo ngh\u0129, d\u1EC5 \u0111\u1ED5i \xFD, c\u1EA7n \u0111\u01B0\u1EE3c tr\xF2 chuy\u1EC7n nhi\u1EC1u')), to('Th\xE1i D\u01B0\u01A1ng', to('c\u1EDFi m\u1EDF, nhi\u1EC7t t\xECnh, r\u1ED9ng l\u01B0\u1EE3ng, th\xEDch gi\xFAp ng\u01B0\u1EDDi', 'n\xF3ng t\xEDnh, b\u1EADn r\u1ED9n vi\u1EC7c b\xEAn ngo\xE0i, \xEDt th\u1EDDi gian cho ri\xEAng m\xECnh')), to('V\u0169 Kh\xFAc', to('th\u1EF1c t\u1EBF, quy\u1EBFt \u0111o\xE1n, gi\u1ECFi lo t\xE0i ch\xEDnh', 'c\u1EE9ng r\u1EAFn, ki\u1EC7m l\u1EDDi, \xEDt b\xE0y t\u1ECF t\xECnh c\u1EA3m')), to('Thi\xEAn \u0110\u1ED3ng', to('hi\u1EC1n h\xF2a, vui v\u1EBB, d\u1EC5 ch\u1ECBu, bi\u1EBFt h\u01B0\u1EDFng cu\u1ED9c s\u1ED1ng', 'th\xEDch an nh\xE0n, ch\u1EADm quy\u1EBFt \u0111\u1ECBnh, d\u1EC5 \u0111\u1ED5i \xFD')), to('Li\xEAm Trinh', to('nguy\xEAn t\u1EAFc, chung th\u1EE7y, c\xF3 ch\xED ti\u1EBFn th\u1EE7', 'n\xF3ng n\u1EA3y, t\xECnh c\u1EA3m m\xE3nh li\u1EC7t, coi tr\u1ECDng s\u1EF1 chung th\u1EE7y')), to('Thi\xEAn Ph\u1EE7', to('\xF4n h\xF2a, chu to\xE0n, bi\u1EBFt vun v\xE9n, gi\u1EEF c\u1EE7a', 'c\u1EA9n tr\u1ECDng qu\xE1 m\u1EE9c, h\u01A1i b\u1EA3o th\u1EE7')), to('Th\xE1i \xC2m', to('d\u1ECBu d\xE0ng, tinh t\u1EBF, gi\xE0u t\xECnh c\u1EA3m, ch\u0103m lo nh\xE0 c\u1EEDa', '\u0111a c\u1EA3m, hay lo bu\u1ED3n, c\u1EA7n \u0111\u01B0\u1EE3c an \u1EE7i')), to('Tham Lang', to('n\u0103ng \u0111\u1ED9ng, cu\u1ED1n h\xFAt, giao ti\u1EBFp gi\u1ECFi, \u0111a t\xE0i', 'th\xEDch giao du, nhi\u1EC1u m\u1ED1i quan h\u1EC7, c\u1EA7n s\u1EF1 tin t\u01B0\u1EDFng')), to('C\u1EF1 M\xF4n', to('\u0103n n\xF3i s\u1EAFc s\u1EA3o, l\xFD l\u1EBD, th\u1EB3ng th\u1EAFn', 'hay tranh lu\u1EADn, d\u1EC5 hi\u1EC3u l\u1EA7m v\xEC l\u1EDDi n\xF3i')), to('Thi\xEAn T\u01B0\u1EDBng', to('ch\xEDnh tr\u1EF1c, chu \u0111\xE1o, bi\u1EBFt ch\u0103m lo ng\u01B0\u1EDDi kh\xE1c', 'hay \xF4m vi\u1EC7c c\u1EE7a ng\u01B0\u1EDDi ngo\xE0i, d\u1EC5 b\u1ECB li\xEAn l\u1EE5y')), to('Thi\xEAn L\u01B0\u01A1ng', to('hi\u1EC1n h\u1EADu, ch\xEDn ch\u1EAFn, ch\u1EEFng ch\u1EA1c nh\u01B0 ng\u01B0\u1EDDi anh, ng\u01B0\u1EDDi ch\u1ECB', 'hay lo chuy\u1EC7n bao \u0111\u1ED3ng, th\xEDch t\u1EF1 do')), to('Th\u1EA5t S\xE1t', to('m\u1EA1nh m\u1EBD, quy\u1EBFt \u0111o\xE1n, c\xF3 ch\xED l\u1EDBn', 'c\xE1 t\xEDnh m\u1EA1nh, d\u1EC5 va ch\u1EA1m, c\u1EA7n nh\u01B0\u1EDDng nh\u1ECBn')), to('Ph\xE1 Qu\xE2n', to('d\xE1m ngh\u0129 d\xE1m l\xE0m, th\xEDch \u0111\u1ED5i m\u1EDBi, can \u0111\u1EA3m', 'th\u1EA5t th\u01B0\u1EDDng, hay thay \u0111\u1ED5i, t\xECnh c\u1EA3m nhi\u1EC1u th\u0103ng tr\u1EA7m'))]);
  this.al_1 = listOf_0([new Triple('T\u1EED Ph\u1EE7 V\u0169 T\u01B0\u1EDBng', setOf_0(['T\u1EED Vi', 'Thi\xEAn Ph\u1EE7', 'V\u0169 Kh\xFAc', 'Thi\xEAn T\u01B0\u1EDBng']), 'v\u1EEFng v\xE0ng, tr\u1ECDng s\u1EF1 \u1ED5n \u0111\u1ECBnh v\xE0 \u0111\u1ECBa v\u1ECB'), new Triple('S\xE1t Ph\xE1 Li\xEAm Tham', setOf_0(['Th\u1EA5t S\xE1t', 'Ph\xE1 Qu\xE2n', 'Li\xEAm Trinh', 'Tham Lang']), 'n\u0103ng \u0111\u1ED9ng, m\u1EA1nh m\u1EBD, th\xEDch th\u1EED th\xE1ch v\xE0 thay \u0111\u1ED5i'), new Triple('C\u01A1 Nguy\u1EC7t \u0110\u1ED3ng L\u01B0\u01A1ng', setOf_0(['Thi\xEAn C\u01A1', 'Th\xE1i \xC2m', 'Thi\xEAn \u0110\u1ED3ng', 'Thi\xEAn L\u01B0\u01A1ng']), '\xF4n h\xF2a, \u01B0a \u1ED5n \u0111\u1ECBnh, thi\xEAn v\u1EC1 tr\xED tu\u1EC7 v\xE0 t\xECnh c\u1EA3m'), new Triple('C\u1EF1 Nh\u1EADt', setOf_0(['C\u1EF1 M\xF4n', 'Th\xE1i D\u01B0\u01A1ng']), 'giao ti\u1EBFp nhi\u1EC1u, nhi\u1EC7t t\xECnh, tr\u1ECDng l\xFD l\u1EBD')]);
  this.bl_1 = mapOf([to('H\xF3a L\u1ED9c', 'th\xEAm t\xE0i l\u1ED9c, m\u1ECDi vi\u1EC7c hanh th\xF4ng'), to('H\xF3a Quy\u1EC1n', 'c\xF3 ti\u1EBFng n\xF3i, quy\u1EBFt \u0111o\xE1n'), to('H\xF3a Khoa', '\u0103n n\xF3i c\xF3 duy\xEAn, g\u1EB7p kh\xF3 c\xF3 ng\u01B0\u1EDDi gi\xFAp'), to('H\xF3a K\u1EF5', 'hay \u0111\u1EC3 b\u1EE5ng, ngh\u0129 nhi\u1EC1u; c\u1EA7n n\xF3i r\xF5 v\u1EDBi nhau'), to('L\u1ED9c T\u1ED3n', 'c\u1EA9n tr\u1ECDng, bi\u1EBFt gi\u1EEF c\u1EE7a'), to('H\u1ED3ng Loan', 'duy\xEAn d\xE1ng, d\u1EC5 c\xF3 t\xECnh duy\xEAn \u0111\u1EB9p'), to('Thi\xEAn H\u1EF7', 'vui v\u1EBB, nhi\u1EC1u h\u1EF7 s\u1EF1'), to('\u0110\xE0o Hoa', 'cu\u1ED1n h\xFAt, c\xF3 duy\xEAn'), to('Long Tr\xEC', 'thanh nh\xE3, c\xF3 h\u1EF7 s\u1EF1'), to('Ph\u01B0\u1EE3ng C\xE1c', 'thanh nh\xE3, c\xF3 h\u1EF7 s\u1EF1'), to('Thi\xEAn \u0110\u1EE9c', 'hi\u1EC1n l\xE0nh, g\u1EB7p kh\xF3 h\xF3a l\xE0nh'), to('Nguy\u1EC7t \u0110\u1EE9c', 'hi\u1EC1n l\xE0nh, g\u1EB7p kh\xF3 h\xF3a l\xE0nh'), to('K\xECnh D\u01B0\u01A1ng', 'c\u01B0\u01A1ng c\u01B0\u1EDDng, n\xF3ng t\xEDnh; n\xEAn nh\u01B0\u1EDDng nh\u1ECBn'), to('\u0110\xE0 La', 'ch\u1EADm r\xE3i, hay d\xE2y d\u01B0a; c\u1EA7n d\u1EE9t kho\xE1t h\u01A1n'), to('H\u1ECFa Tinh', 'n\xF3ng v\u1ED9i, c\u1EA3m x\xFAc l\xEAn xu\u1ED1ng nhanh'), to('Linh Tinh', 'hay gi\u1EEF trong l\xF2ng, bu\u1ED3n phi\u1EC1n \xE2m th\u1EA7m'), to('\u0110\u1ECBa Kh\xF4ng', 'suy ngh\u0129 kh\xE1c ng\u01B0\u1EDDi; chi ti\xEAu c\u1EA7n t\xEDnh to\xE1n'), to('\u0110\u1ECBa Ki\u1EBFp', 'nhi\u1EC1u th\u0103ng tr\u1EA7m; n\xEAn chu\u1EA9n b\u1ECB k\u1EF9 tr\u01B0\u1EDBc vi\u1EC7c l\u1EDBn'), to('C\xF4 Th\u1EA7n', 'th\xEDch kh\xF4ng gian ri\xEAng, c\u1EA7n \u0111\u01B0\u1EE3c quan t\xE2m'), to('Qu\u1EA3 T\xFA', 'th\xEDch kh\xF4ng gian ri\xEAng, c\u1EA7n \u0111\u01B0\u1EE3c quan t\xE2m'), to('Thi\xEAn H\xECnh', 'nguy\xEAn t\u1EAFc, nghi\xEAm kh\u1EAFc v\u1EDBi b\u1EA3n th\xE2n')]);
  this.cl_1 = setOf_0(['H\u1ED3ng Loan', 'Thi\xEAn H\u1EF7', '\u0110\xE0o Hoa', 'Long Tr\xEC', 'Ph\u01B0\u1EE3ng C\xE1c', 'Thi\xEAn \u0110\u1EE9c', 'Nguy\u1EC7t \u0110\u1EE9c']);
  this.dl_1 = setOf_0(['K\xECnh D\u01B0\u01A1ng', '\u0110\xE0 La', 'H\u1ECFa Tinh', 'Linh Tinh', '\u0110\u1ECBa Kh\xF4ng', '\u0110\u1ECBa Ki\u1EBFp']);
  this.el_1 = setOf_0(['C\xF4 Th\u1EA7n', 'Qu\u1EA3 T\xFA', 'Thi\xEAn H\xECnh']);
}
protoOf(CompatPalaces).ll = function (mode, a, b, viewYear) {
  var tmp0_elvis_lhs = a.si_1;
  var tmp;
  if (tmp0_elvis_lhs == null) {
    return emptyList();
  } else {
    tmp = tmp0_elvis_lhs;
  }
  var ha = tmp;
  var tmp1_elvis_lhs = b.si_1;
  var tmp_0;
  if (tmp1_elvis_lhs == null) {
    return emptyList();
  } else {
    tmp_0 = tmp1_elvis_lhs;
  }
  var hb = tmp_0;
  var ca = TuViCalculator_getInstance().ng(new BirthInput(a.pi_1, a.qi_1, a.ri_1, ha, viewYear));
  var cb = TuViCalculator_getInstance().ng(new BirthInput(b.pi_1, b.qi_1, b.ri_1, hb, viewYear));
  return mode === 'DOI' ? listOf_0([compare_0(this, 'Phu Th\xEA ' + a.pi_1 + ' \u2013 M\u1EC7nh ' + b.pi_1, side(this, a.pi_1, ca, 'Phu Th\xEA'), side(this, b.pi_1, cb, 'M\u1EC7nh'), true, scored(this, ca, 'Phu Th\xEA', cb, a, b)), compare_0(this, 'Phu Th\xEA ' + b.pi_1 + ' \u2013 M\u1EC7nh ' + a.pi_1, side(this, b.pi_1, cb, 'Phu Th\xEA'), side(this, a.pi_1, ca, 'M\u1EC7nh'), true, scored(this, cb, 'Phu Th\xEA', ca, b, a)), compare$default(this, 'M\u1EC7nh ' + a.pi_1 + ' \u2013 M\u1EC7nh ' + b.pi_1, side(this, a.pi_1, ca, 'M\u1EC7nh'), side(this, b.pi_1, cb, 'M\u1EC7nh'), false)]) : listOf_0([compare_0(this, 'T\u1EED T\u1EE9c ' + a.pi_1 + ' \u2013 M\u1EC7nh ' + b.pi_1, side(this, a.pi_1, ca, 'T\u1EED T\u1EE9c'), side(this, b.pi_1, cb, 'M\u1EC7nh'), true, scored(this, ca, 'T\u1EED T\u1EE9c', cb, a, b)), compare_0(this, 'Ph\u1EE5 M\u1EABu ' + b.pi_1 + ' \u2013 M\u1EC7nh ' + a.pi_1, side(this, b.pi_1, cb, 'Ph\u1EE5 M\u1EABu'), side(this, a.pi_1, ca, 'M\u1EC7nh'), true, scored(this, cb, 'Ph\u1EE5 M\u1EABu', ca, b, a)), compare$default(this, 'M\u1EC7nh ' + a.pi_1 + ' \u2013 M\u1EC7nh ' + b.pi_1, side(this, a.pi_1, ca, 'M\u1EC7nh'), side(this, b.pi_1, cb, 'M\u1EC7nh'), false)]);
};
protoOf(CompatPalaces).ml = function (p) {
  // Inline function 'kotlin.text.buildString' call
  // Inline function 'kotlin.contracts.contract' call
  // Inline function 'kotlin.apply' call
  var this_0 = StringBuilder_init_$Create$_0();
  // Inline function 'kotlin.contracts.contract' call
  // Inline function 'com.tuvi.core.CompatPalaces.json.<anonymous>' call
  this_0.m5('{"title":').m5(ChartJson_instance.y8(p.uk_1));
  this_0.m5(',"verdict":').m5(ChartJson_instance.y8(p.xk_1.o1_1));
  this_0.m5(',"label":').m5(ChartJson_instance.y8(p.xk_1.equals(Verdict_XAU_getInstance()) ? 'C\u1EA7n vun \u0111\u1EAFp' : p.xk_1.yi_1));
  this_0.m5(',"left":').m5(json$_anonymous_$side_jvd5pm(p.vk_1));
  this_0.m5(',"right":').m5(json$_anonymous_$side_jvd5pm(p.wk_1));
  var tmp = this_0.m5(',"paragraphs":');
  tmp.m5(joinToString_0(p.yk_1, ',', '[', ']', VOID, VOID, CompatPalaces$json$lambda));
  this_0.n5(_Char___init__impl__6a9atx(125));
  return this_0.toString();
};
var CompatPalaces_instance;
function CompatPalaces_getInstance() {
  if (CompatPalaces_instance == null)
    new CompatPalaces();
  return CompatPalaces_instance;
}
function Result_0(percent, verdict, sections) {
  this.dk_1 = percent;
  this.ek_1 = verdict;
  this.fk_1 = sections;
}
protoOf(Result_0).toString = function () {
  return 'Result(percent=' + this.dk_1 + ', verdict=' + this.ek_1 + ', sections=' + toString_1(this.fk_1) + ')';
};
protoOf(Result_0).hashCode = function () {
  var result = this.dk_1;
  result = imul_0(result, 31) + getStringHashCode(this.ek_1) | 0;
  result = imul_0(result, 31) + hashCode(this.fk_1) | 0;
  return result;
};
protoOf(Result_0).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof Result_0))
    return false;
  var tmp0_other_with_cast = other instanceof Result_0 ? other : THROW_CCE();
  if (!(this.dk_1 === tmp0_other_with_cast.dk_1))
    return false;
  if (!(this.ek_1 === tmp0_other_with_cast.ek_1))
    return false;
  if (!equals(this.fk_1, tmp0_other_with_cast.fk_1))
    return false;
  return true;
};
function CompatParent() {
}
protoOf(CompatParent).nl = function (parent, child) {
  var p = new Person(LunarCalendar_instance.fb(parent.ri_1).kb_1, parent.qi_1);
  var c = new Person(LunarCalendar_instance.fb(child.ri_1).kb_1, child.qi_1);
  var ep = p.qj().xb_1;
  var ec = c.qj().xb_1;
  var text = p.qj().wb_1 + ' (' + ep.tb_1 + ') \u2013 ' + c.qj().wb_1 + ' (' + ec.tb_1 + ')';
  var menh = ep.ub(ec) ? new Criterion('M\u1EC7nh cha m\u1EB9 \u2013 con', Verdict_TOT_getInstance(), text + ': m\u1EC7nh cha m\u1EB9 sinh m\u1EC7nh con, cha m\u1EB9 n\xE2ng \u0111\u1EE1, con \u0111\u01B0\u1EE3c che ch\u1EDF.') : ec.ub(ep) ? new Criterion('M\u1EC7nh cha m\u1EB9 \u2013 con', Verdict_TOT_getInstance(), text + ': m\u1EC7nh con sinh m\u1EC7nh cha m\u1EB9, con l\xE0 ch\u1ED7 d\u1EF1a tinh th\u1EA7n, g\u1EAFn b\xF3 v\u1EDBi cha m\u1EB9.') : ep.equals(ec) ? new Criterion('M\u1EC7nh cha m\u1EB9 \u2013 con', Verdict_BINH_getInstance(), text + ': c\xF9ng h\xE0nh, b\xECnh h\xF2a, t\xEDnh n\u1EBFt gi\u1ED1ng nhau.') : ep.vb(ec) ? new Criterion('M\u1EC7nh cha m\u1EB9 \u2013 con', Verdict_XAU_getInstance(), text + ': m\u1EC7nh cha m\u1EB9 kh\u1EAFc m\u1EC7nh con; cha m\u1EB9 n\xEAn m\u1EC1m m\u1ECFng, tr\xE1nh \xE1p \u0111\u1EB7t \u0111\u1EC3 con tho\u1EA3i m\xE1i.') : new Criterion('M\u1EC7nh cha m\u1EB9 \u2013 con', Verdict_XAU_getInstance(), text + ': m\u1EC7nh con kh\u1EAFc m\u1EC7nh cha m\u1EB9; con c\xF3 c\xE1 t\xEDnh m\u1EA1nh, cha m\u1EB9 n\xEAn l\u1EAFng nghe v\xE0 h\u01B0\u1EDBng d\u1EABn nh\u1EB9 nh\xE0ng.');
  // Inline function 'kotlin.let' call
  // Inline function 'kotlin.contracts.contract' call
  // Inline function 'com.tuvi.core.CompatParent.byYear.<anonymous>' call
  var it = Compatibility_getInstance().ql(p, c);
  var can = it.rl(VOID, VOID, replace(it.cj_1, 'd\u1EC5 kh\xE1c quan \u0111i\u1EC3m, n\xEAn b\xE0n b\u1EA1c nh\u1EB9 nh\xE0ng', 'cha m\u1EB9 v\xE0 con d\u1EC5 kh\xE1c quan \u0111i\u1EC3m, n\xEAn tr\xF2 chuy\u1EC7n nh\u1EB9 nh\xE0ng'));
  // Inline function 'kotlin.let' call
  // Inline function 'kotlin.contracts.contract' call
  // Inline function 'com.tuvi.core.CompatParent.byYear.<anonymous>' call
  var it_0 = Compatibility_getInstance().sl(p, c);
  var chi = it_0.rl(VOID, VOID, replace(replace(it_0.cj_1, 'hai ng\u01B0\u1EDDi kh\xE1c nh\u1ECBp s\u1ED1ng, c\u1EA7n d\xE0nh th\u1EDDi gian hi\u1EC3u nhau', 'cha m\u1EB9 v\xE0 con kh\xE1c nh\u1ECBp s\u1ED1ng, c\u1EA7n d\xE0nh th\u1EDDi gian hi\u1EC3u nhau'), 'd\u1EC5 hi\u1EC3u l\u1EA7m v\u1EB7t, n\xEAn n\xF3i r\xF5 v\u1EDBi nhau', 'd\u1EC5 hi\u1EC3u l\u1EA7m v\u1EB7t, n\xEAn gi\u1EA3i th\xEDch r\xF5 v\u1EDBi con'));
  return new CompatSection('Theo n\u0103m sinh', listOf_0([menh, can, chi]));
};
protoOf(CompatParent).mj = function (parent, child, viewYear) {
  var tmp0_elvis_lhs = parent.si_1;
  var tmp;
  if (tmp0_elvis_lhs == null) {
    return null;
  } else {
    tmp = tmp0_elvis_lhs;
  }
  var hp = tmp;
  var tmp1_elvis_lhs = child.si_1;
  var tmp_0;
  if (tmp1_elvis_lhs == null) {
    return null;
  } else {
    tmp_0 = tmp1_elvis_lhs;
  }
  var hc = tmp_0;
  var cp = TuViCalculator_getInstance().ng(new BirthInput(parent.pi_1, parent.qi_1, parent.ri_1, hp, viewYear));
  var cc = TuViCalculator_getInstance().ng(new BirthInput(child.pi_1, child.qi_1, child.ri_1, hc, viewYear));
  return new CompatSection('Theo l\xE1 s\u1ED1 t\u1EED vi', listOf_0([CompatDeep_getInstance().nj(cp, 'T\u1EED T\u1EE9c', cc, parent.pi_1, child.pi_1, 'con h\u1EE3p v\u1EDBi \u0111i\u1EC1u cha m\u1EB9 mong m\u1ECFi'), CompatDeep_getInstance().nj(cc, 'Ph\u1EE5 M\u1EABu', cp, child.pi_1, parent.pi_1, 'con g\u1EAFn b\xF3, d\u1EC5 tr\xF2 chuy\u1EC7n v\u1EDBi cha m\u1EB9'), CompatDeep_getInstance().oj(cp, cc, parent.pi_1, child.pi_1)]));
};
protoOf(CompatParent).ck = function (parent, child, viewYear) {
  var day = CompatDeep_getInstance().jj(parent, child);
  // Inline function 'kotlin.collections.filter' call
  // Inline function 'kotlin.collections.filterTo' call
  var this_0 = day.ui_1;
  var destination = ArrayList_init_$Create$();
  var tmp0_iterator = this_0.g();
  while (tmp0_iterator.h()) {
    var element = tmp0_iterator.i();
    // Inline function 'com.tuvi.core.CompatParent.compute.<anonymous>' call
    if (!(element.aj_1 === 'Th\xE1ng sinh')) {
      destination.e(element);
    }
  }
  var dayPc = new CompatSection(day.ti_1, destination);
  var scored = listOfNotNull([this.nl(parent, child), dayPc, this.mj(parent, child, viewYear)]);
  // Inline function 'kotlin.collections.sumOf' call
  var sum = 0;
  var tmp0_iterator_0 = scored.g();
  while (tmp0_iterator_0.h()) {
    var element_0 = tmp0_iterator_0.i();
    var tmp = sum;
    // Inline function 'com.tuvi.core.CompatParent.compute.<anonymous>' call
    sum = tmp + element_0.vi() | 0;
  }
  var tmp$ret$4 = sum;
  var tmp_0 = imul_0(tmp$ret$4, 100);
  // Inline function 'kotlin.collections.sumOf' call
  var sum_0 = 0;
  var tmp0_iterator_1 = scored.g();
  while (tmp0_iterator_1.h()) {
    var element_1 = tmp0_iterator_1.i();
    var tmp_1 = sum_0;
    // Inline function 'com.tuvi.core.CompatParent.compute.<anonymous>' call
    sum_0 = tmp_1 + element_1.dj() | 0;
  }
  var tmp$ret$6 = sum_0;
  var percent = tmp_0 / coerceAtLeast(tmp$ret$6, 1) | 0;
  var verdict = percent >= 75 ? 'R\u1EA5t h\u1EE3p' : percent >= 60 ? 'H\u1EE3p' : percent >= 45 ? 'B\xECnh th\u01B0\u1EDDng' : 'C\u1EA7n dung h\xF2a';
  return new Result_0(percent, verdict, scored);
};
protoOf(CompatParent).vj = function (percent) {
  return percent >= 75 ? 'Cha m\u1EB9 v\xE0 con c\xF3 nhi\u1EC1u \u0111i\u1EC3m t\u01B0\u01A1ng sinh: d\u1EC5 hi\u1EC3u nhau, con \u0111\u01B0\u1EE3c n\xE2ng \u0111\u1EE1 v\xE0 c\u0169ng \u0111em l\u1EA1i ni\u1EC1m vui cho gia \u0111\xECnh. H\xE3y gi\u1EEF s\u1EF1 g\u1EA7n g\u0169i, tr\xF2 chuy\u1EC7n v\u1EDBi con m\u1ED7i ng\xE0y.' : percent >= 60 ? 'Cha m\u1EB9 v\xE0 con h\u1EE3p nhau \u1EDF nhi\u1EC1u \u0111i\u1EC3m, v\xE0i \u0111i\u1EC3m kh\xE1c nhau nh\u1ECF ch\u1EC9 c\u1EA7n th\xEAm ki\xEAn nh\u1EABn. Khen ng\u1EE3i \u0111\xFAng l\xFAc v\xE0 l\u1EAFng nghe con s\u1EBD gi\xFAp gia \u0111\xECnh ng\xE0y c\xE0ng g\u1EAFn b\xF3.' : percent >= 45 ? 'Cha m\u1EB9 v\xE0 con c\xF3 \u0111i\u1EC3m h\u1EE3p v\xE0 c\u0169ng c\xF3 \u0111i\u1EC3m kh\xE1c, \u0111i\u1EC1u r\u1EA5t b\xECnh th\u01B0\u1EDDng trong m\u1ECDi gia \u0111\xECnh. T\xF4n tr\u1ECDng c\xE1 t\xEDnh c\u1EE7a con v\xE0 gi\u1EA3i th\xEDch nh\u1EB9 nh\xE0ng thay v\xEC \xE1p \u0111\u1EB7t l\xE0 \u0111\u1EE7 \u0111\u1EC3 \xEAm \u1EA5m.' : 'Theo quan ni\u1EC7m d\xE2n gian, tu\u1ED5i cha m\u1EB9 v\xE0 con c\xF3 v\xE0i y\u1EBFu t\u1ED1 ch\u01B0a thu\u1EADn, n\xEAn \u0111\xF4i khi suy ngh\u0129 ch\u01B0a c\xF9ng nh\u1ECBp. \u0110\xE2y kh\xF4ng ph\u1EA3i \u0111i\u1EC1u \u0111\xE1ng lo: s\u1EF1 y\xEAu th\u01B0\u01A1ng, ki\xEAn nh\u1EABn v\xE0 c\xE1ch d\u1EA1y con m\u1EDBi l\xE0 \u0111i\u1EC1u quy\u1EBFt \u0111\u1ECBnh.';
};
var CompatParent_instance;
function CompatParent_getInstance() {
  return CompatParent_instance;
}
function lookup($this, list, name) {
  var tmp$ret$1;
  $l$block: {
    // Inline function 'kotlin.collections.firstOrNull' call
    var tmp0_iterator = list.g();
    while (tmp0_iterator.h()) {
      var element = tmp0_iterator.i();
      // Inline function 'com.tuvi.core.CompatReport.lookup.<anonymous>' call
      if (startsWith(name, element.d7_1) || contains_0(name, element.d7_1)) {
        tmp$ret$1 = element;
        break $l$block;
      }
    }
    tmp$ret$1 = null;
  }
  var tmp0_safe_receiver = tmp$ret$1;
  var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.e7_1;
  return tmp1_elvis_lhs == null ? '' : tmp1_elvis_lhs;
}
function gender($this, g) {
  switch (g) {
    case 'NAM':
      return Gender_NAM_getInstance();
    case 'NU':
      return Gender_NU_getInstance();
    default:
      return null;
  }
}
function valid_0($this, d, m, y, h) {
  return (1901 <= y ? y <= 2099 : false) && (1 <= m ? m <= 12 : false) && (1 <= d ? d <= Almanac_getInstance().qb(m, y) : false) && (-1 <= h ? h <= 11 : false);
}
function error_1($this, msg) {
  return '{"error":' + ChartJson_instance.y8(msg) + '}';
}
function build$key(sb, k) {
  if (sb.a() > 1) {
    sb.n5(_Char___init__impl__6a9atx(44));
  }
  sb.m5(ChartJson_instance.y8(k)).n5(_Char___init__impl__6a9atx(58));
}
function build$crit($mode, c) {
  // Inline function 'kotlin.text.buildString' call
  // Inline function 'kotlin.contracts.contract' call
  // Inline function 'kotlin.apply' call
  var this_0 = StringBuilder_init_$Create$_0();
  // Inline function 'kotlin.contracts.contract' call
  // Inline function 'com.tuvi.core.CompatReport.build.crit.<anonymous>' call
  this_0.m5('{"name":').m5(ChartJson_instance.y8(c.aj_1));
  this_0.m5(',"verdict":').m5(ChartJson_instance.y8(c.bj_1.o1_1));
  this_0.m5(',"label":').m5(ChartJson_instance.y8(c.bj_1.equals(Verdict_XAU_getInstance()) ? 'C\u1EA7n vun \u0111\u1EAFp' : c.bj_1.yi_1));
  this_0.m5(',"detail":').m5(ChartJson_instance.y8(c.cj_1));
  var m = lookup(CompatReport_getInstance(), CompatReport_getInstance().tl_1, c.aj_1);
  // Inline function 'kotlin.text.isNotEmpty' call
  if (charSequenceLength(m) > 0) {
    this_0.m5(',"meaning":').m5(ChartJson_instance.y8(m));
  }
  var e = CompatTexts_getInstance().wl($mode, c.aj_1, c.bj_1);
  // Inline function 'kotlin.text.isNotEmpty' call
  if (charSequenceLength(e) > 0) {
    this_0.m5(',"explain":').m5(ChartJson_instance.y8(e));
  }
  if (c.bj_1.equals(Verdict_XAU_getInstance())) {
    var n = lookup(CompatReport_getInstance(), CompatReport_getInstance().ul_1, c.aj_1);
    // Inline function 'kotlin.text.isNotEmpty' call
    if (charSequenceLength(n) > 0) {
      this_0.m5(',"nurture":').m5(ChartJson_instance.y8(n));
    }
  }
  this_0.n5(_Char___init__impl__6a9atx(125));
  return this_0.toString();
}
function build$section($mode, s, counted) {
  // Inline function 'kotlin.text.buildString' call
  // Inline function 'kotlin.contracts.contract' call
  // Inline function 'kotlin.apply' call
  var this_0 = StringBuilder_init_$Create$_0();
  // Inline function 'kotlin.contracts.contract' call
  // Inline function 'com.tuvi.core.CompatReport.build.section.<anonymous>' call
  this_0.m5('{"title":').m5(ChartJson_instance.y8(s.ti_1));
  this_0.m5(',"counted":').d6(counted);
  if (counted) {
    this_0.m5(',"score":').e6(s.vi()).m5(',"max":').e6(s.dj());
  }
  var tmp = this_0.m5(',"criteria":');
  tmp.m5(joinToString_0(s.ui_1, ',', '[', ']', VOID, VOID, CompatReport$build$section$lambda($mode)));
  this_0.n5(_Char___init__impl__6a9atx(125));
  return this_0.toString();
}
function build$person(p, lun) {
  // Inline function 'kotlin.text.buildString' call
  // Inline function 'kotlin.contracts.contract' call
  // Inline function 'kotlin.apply' call
  var this_0 = StringBuilder_init_$Create$_0();
  // Inline function 'kotlin.contracts.contract' call
  // Inline function 'com.tuvi.core.CompatReport.build.person.<anonymous>' call
  var pp = new Person(lun, p.qi_1);
  this_0.m5('{"name":').m5(ChartJson_instance.y8(p.pi_1));
  this_0.m5(',"gender":').m5(ChartJson_instance.y8(p.qi_1.o1_1));
  this_0.m5(',"solar":').m5(ChartJson_instance.y8('' + p.ri_1.bb_1 + '/' + p.ri_1.cb_1 + '/' + p.ri_1.db_1));
  this_0.m5(',"yearName":').m5(ChartJson_instance.y8(pp.xl()));
  this_0.m5(',"menh":').m5(ChartJson_instance.y8(pp.qj().wb_1));
  this_0.m5(',"kua":').m5(ChartJson_instance.y8(BatTrach_getInstance().gm(lun, p.qi_1).bm_1));
  this_0.m5(',"hasHour":').d6(!(p.si_1 == null));
  this_0.n5(_Char___init__impl__6a9atx(125));
  return this_0.toString();
}
function CompatReport$build$lambda($mode) {
  return function (it) {
    return build$crit($mode, it);
  };
}
function CompatReport$build$lambda_0($mode) {
  return function (it) {
    return build$crit($mode, it);
  };
}
function CompatReport$build$lambda_1($mode) {
  return function (it) {
    return build$section($mode, it, true);
  };
}
function CompatReport$build$lambda_2($mode) {
  return function (it) {
    return build$section($mode, it, false);
  };
}
function CompatReport$build$lambda_3(it) {
  return CompatPalaces_getInstance().ml(it);
}
function CompatReport$build$section$lambda($mode) {
  return function (it) {
    return build$crit($mode, it);
  };
}
function CompatReport() {
  CompatReport_instance = this;
  this.tl_1 = listOf_0([to('Ng\u0169 h\xE0nh b\u1EA3n m\u1EC7nh', 'M\u1EC7nh theo n\u0103m sinh l\xE0 n\u1EC1n t\xEDnh c\xE1ch v\xE0 "kh\xED" c\u1EE7a m\u1ED7i ng\u01B0\u1EDDi: m\u1EC7nh h\u1EE3p th\xEC d\u1EC5 n\xE2ng \u0111\u1EE1 nhau trong cu\u1ED9c s\u1ED1ng v\xE0 l\xE0m \u0103n.'), to('Thi\xEAn can', 'Thi\xEAn can n\u0103m sinh n\xF3i v\u1EC1 c\xE1ch ngh\u0129, c\xE1ch nh\xECn v\u1EA5n \u0111\u1EC1: can h\u1EE3p th\xEC d\u1EC5 th\u1ED1ng nh\u1EA5t khi b\xE0n vi\u1EC7c l\u1EDBn.'), to('\u0110\u1ECBa chi', 'Con gi\xE1p n\xF3i v\u1EC1 t\xEDnh kh\xED v\xE0 nh\u1ECBp s\u1ED1ng h\u1EB1ng ng\xE0y: chi h\u1EE3p th\xEC \u1EDF c\u1EA1nh nhau tho\u1EA3i m\xE1i, \xEDt va ch\u1EA1m v\u1EB7t.'), to('Cung phi B\xE1t Tr\u1EA1ch', 'Cung phi d\xF9ng \u0111\u1EC3 ch\u1ECDn h\u01B0\u1EDBng nh\xE0, h\u01B0\u1EDBng gi\u01B0\u1EDDng: hai cung c\xF9ng nh\xF3m th\xEC d\u1EC5 ch\u1ECDn \u0111\u01B0\u1EE3c h\u01B0\u1EDBng nh\xE0 h\u1EE3p c\u1EA3 hai.'), to('Chi ng\xE0y sinh', 'Chi c\u1EE7a ng\xE0y sinh (cung ph\u1ED1i trong B\xE1t T\u1EF1) ph\u1EA3n \xE1nh s\u1EF1 g\u1EA7n g\u0169i, \u0111\u1ED3ng c\u1EA3m khi chung s\u1ED1ng.'), to('Nh\u1EADt ch\u1EE7', 'Can ng\xE0y sinh l\xE0 "b\u1EA3n th\xE2n" trong B\xE1t T\u1EF1: hai nh\u1EADt ch\u1EE7 h\u1EE3p th\xEC d\u1EC5 th\u1EA5u hi\u1EC3u nhau t\u1EEB b\xEAn trong.'), to('Th\xE1ng sinh', 'Th\xE1ng sinh ph\u1EA3n \xE1nh nh\u1ECBp sinh ho\u1EA1t, th\xF3i quen trong gia \u0111\xECnh.'), to('Ng\u0169 h\xE0nh b\u1ED5 tr\u1EE3', 'M\u1ED7i ng\u01B0\u1EDDi m\u1EA1nh, y\u1EBFu \u1EDF nh\u1EEFng h\xE0nh kh\xE1c nhau: ng\u01B0\u1EDDi n\xE0y c\xF3 nhi\u1EC1u h\xE0nh m\xE0 ng\u01B0\u1EDDi kia thi\u1EBFu l\xE0 b\xF9 \u0111\u1EAFp cho nhau.'), to('Phu Th\xEA', 'Cung Phu Th\xEA cho bi\u1EBFt m\u1EABu ng\u01B0\u1EDDi b\u1EA1n \u0111\u1EDDi m\u1ED7i ng\u01B0\u1EDDi h\u01B0\u1EDBng t\u1EDBi: kh\u1EDBp v\u1EDBi cung M\u1EC7nh c\u1EE7a ng\u01B0\u1EDDi kia l\xE0 "\u0111\xFAng ng\u01B0\u1EDDi".'), to('Duy\xEAn v\u1EE3 ch\u1ED3ng', 'C\xE1c sao t\xECnh duy\xEAn trong cung Phu Th\xEA cho bi\u1EBFt \u0111\u01B0\u1EDDng t\xECnh c\u1EA3m thu\u1EADn hay c\u1EA7n ki\xEAn nh\u1EABn.'), to('C\u1EE5c \u2013 M\u1EC7nh', 'C\u1EE5c l\xE0 "\u0111\u1EA5t" nu\xF4i l\xE1 s\u1ED1, M\u1EC7nh l\xE0 b\u1EA3n th\xE2n: C\u1EE5c ng\u01B0\u1EDDi n\xE0y h\u1EE3p M\u1EC7nh ng\u01B0\u1EDDi kia th\xEC d\u1EC5 c\xF9ng nhau ph\xE1t tri\u1EC3n.'), to('M\u1EC7nh cha m\u1EB9 \u2013 con', 'M\u1EC7nh cha m\u1EB9 v\xE0 con cho bi\u1EBFt chi\u1EC1u n\xE2ng \u0111\u1EE1 trong gia \u0111\xECnh: ai sinh cho ai, ai c\u1EA7n m\u1EC1m m\u1ECFng h\u01A1n.'), to('T\u1EED T\u1EE9c', 'Cung T\u1EED T\u1EE9c c\u1EE7a cha m\u1EB9 cho bi\u1EBFt cha m\u1EB9 h\xECnh dung v\u1EC1 ng\u01B0\u1EDDi con c\u1EE7a m\xECnh: kh\u1EDBp v\u1EDBi M\u1EC7nh c\u1EE7a con l\xE0 cha m\u1EB9 d\u1EC5 th\u1EA5u hi\u1EC3u con.'), to('Ph\u1EE5 M\u1EABu', 'Cung Ph\u1EE5 M\u1EABu c\u1EE7a con cho bi\u1EBFt s\u1EF1 g\u1EAFn b\xF3 v\u1EDBi cha m\u1EB9: kh\u1EDBp v\u1EDBi M\u1EC7nh cha m\u1EB9 l\xE0 con g\u1EA7n g\u0169i, d\u1EC5 tr\xF2 chuy\u1EC7n v\u1EDBi cha m\u1EB9.')]);
  this.ul_1 = listOf_0([to('Ng\u0169 h\xE0nh b\u1EA3n m\u1EC7nh', 'D\xF9ng m\xE0u s\u1EAFc, \u0111\u1ED3 v\u1EADt thu\u1ED9c h\xE0nh trung gian (h\xE0nh n\u1ED1i hai m\u1EC7nh) trong nh\xE0; vi\u1EC7c l\u1EDBn n\xEAn b\xE0n k\u1EF9 c\xF9ng nhau.'), to('Thi\xEAn can', 'Khi b\xE0n vi\u1EC7c l\u1EDBn, m\u1ED7i ng\u01B0\u1EDDi n\xF3i h\u1EBFt \xFD r\u1ED3i m\u1EDBi quy\u1EBFt; tr\xE1nh quy\u1EBFt v\u1ED9i khi \u0111ang c\u0103ng th\u1EB3ng.'), to('\u0110\u1ECBa chi', 'T\xF4n tr\u1ECDng nh\u1ECBp sinh ho\u1EA1t ri\xEAng c\u1EE7a nhau (gi\u1EDD gi\u1EA5c, s\u1EDF th\xEDch); d\xE0nh th\u1EDDi gian chung c\u1ED1 \u0111\u1ECBnh m\u1ED7i tu\u1EA7n.'), to('Cung phi B\xE1t Tr\u1EA1ch', 'Ch\u1ECDn h\u01B0\u1EDBng nh\xE0, h\u01B0\u1EDBng gi\u01B0\u1EDDng theo ng\u01B0\u1EDDi tr\u1EE5 c\u1ED9t; ng\u01B0\u1EDDi c\xF2n l\u1EA1i ch\u1ECDn h\u01B0\u1EDBng b\xE0n l\xE0m vi\u1EC7c h\u1EE3p m\xECnh.'), to('Chi ng\xE0y sinh', 'N\xF3i r\xF5 \u0111i\u1EC1u m\xECnh c\u1EA7n thay v\xEC \u0111\u1EC3 ng\u01B0\u1EDDi kia t\u1EF1 \u0111o\xE1n; gi\u1EEF th\xF3i quen h\u1ECFi han nhau m\u1ED7i ng\xE0y.'), to('Nh\u1EADt ch\u1EE7', 'Hai c\xE1 t\xEDnh m\u1EA1nh: chia r\xF5 vi\u1EC7c ai lo, ai quy\u1EBFt \u0111\u1EC3 tr\xE1nh gi\u1EABm ch\xE2n nhau.'), to('Th\xE1ng sinh', 'Th\u1ED1ng nh\u1EA5t l\u1ECBch sinh ho\u1EA1t chung (\u0103n u\u1ED1ng, ngh\u1EC9 ng\u01A1i, th\u0103m hai b\xEAn gia \u0111\xECnh).'), to('Phu Th\xEA', 'M\u1ED7i ng\u01B0\u1EDDi k\u1EF3 v\u1ECDng \u1EDF nhau m\u1ED9t ki\u1EC3u: n\xF3i r\xF5 mong mu\u1ED1n c\u1EE7a m\xECnh \u0111\u1EC3 ng\u01B0\u1EDDi kia hi\u1EC3u.'), to('Duy\xEAn v\u1EE3 ch\u1ED3ng', 'Ki\xEAn nh\u1EABn qua giai \u0111o\u1EA1n \u0111\u1EA7u; th\u1EB3ng th\u1EAFn, kh\xF4ng \u0111\u1EC3 chuy\u1EC7n nh\u1ECF th\xE0nh kh\xFAc m\u1EAFc.'), to('C\u1EE5c \u2013 M\u1EC7nh', 'H\u1ED7 tr\u1EE3 s\u1EF1 nghi\u1EC7p c\u1EE7a nhau b\u1EB1ng vi\u1EC7c c\u1EE5 th\u1EC3, ghi nh\u1EADn c\xF4ng s\u1EE9c c\u1EE7a nhau.'), to('M\u1EC7nh cha m\u1EB9 \u2013 con', 'Cha m\u1EB9 n\xEAn m\u1EC1m m\u1ECFng, khen nhi\u1EC1u h\u01A1n ch\xEA; \u0111\u1EC3 con \u0111\u01B0\u1EE3c ch\u1ECDn trong nh\u1EEFng vi\u1EC7c nh\u1ECF.'), to('T\u1EED T\u1EE9c', 'Ch\u1EA5p nh\u1EADn con c\xF3 c\xE1 t\xEDnh ri\xEAng, kh\xF4ng so s\xE1nh con v\u1EDBi ng\u01B0\u1EDDi kh\xE1c.'), to('Ph\u1EE5 M\u1EABu', 'D\xE0nh th\u1EDDi gian ri\xEAng v\u1EDBi con, l\u1EAFng nghe con k\u1EC3 chuy\u1EC7n m\u1ED7i ng\xE0y.')]);
}
protoOf(CompatReport).hm = function (mode, nameA, genderA, dayA, monthA, yearA, hourA, nameB, genderB, dayB, monthB, yearB, hourB, viewYear) {
  if (!(mode === 'DOI') && !(mode === 'CHAMECON'))
    return error_1(this, 'Ch\u1EBF \u0111\u1ED9 gh\xE9p kh\xF4ng h\u1EE3p l\u1EC7');
  var tmp0_elvis_lhs = gender(this, genderA);
  var tmp;
  if (tmp0_elvis_lhs == null) {
    return error_1(this, 'Th\xF4ng tin ng\u01B0\u1EDDi th\u1EE9 nh\u1EA5t kh\xF4ng h\u1EE3p l\u1EC7');
  } else {
    tmp = tmp0_elvis_lhs;
  }
  var ga = tmp;
  var tmp1_elvis_lhs = gender(this, genderB);
  var tmp_0;
  if (tmp1_elvis_lhs == null) {
    return error_1(this, 'Th\xF4ng tin ng\u01B0\u1EDDi th\u1EE9 hai kh\xF4ng h\u1EE3p l\u1EC7');
  } else {
    tmp_0 = tmp1_elvis_lhs;
  }
  var gb = tmp_0;
  if (!valid_0(this, dayA, monthA, yearA, hourA))
    return error_1(this, 'Th\xF4ng tin ng\u01B0\u1EDDi th\u1EE9 nh\u1EA5t kh\xF4ng h\u1EE3p l\u1EC7');
  if (!valid_0(this, dayB, monthB, yearB, hourB))
    return error_1(this, 'Th\xF4ng tin ng\u01B0\u1EDDi th\u1EE9 hai kh\xF4ng h\u1EE3p l\u1EC7');
  if (!(1901 <= viewYear ? viewYear <= 2099 : false))
    return error_1(this, 'N\u0103m xem kh\xF4ng h\u1EE3p l\u1EC7');
  // Inline function 'kotlin.text.trim' call
  var tmp_1 = toString_1(trim(isCharSequence(nameA) ? nameA : THROW_CCE()));
  // Inline function 'kotlin.text.trim' call
  var tmp$ret$1 = toString_1(trim(isCharSequence(nameB) ? nameB : THROW_CCE()));
  var _destruct__k2r9zo = this.im(mode, tmp_1, ga, tmp$ret$1, gb);
  var la = _destruct__k2r9zo.f7();
  var lb = _destruct__k2r9zo.g7();
  var tmp_2 = new SolarDate(dayA, monthA, yearA);
  // Inline function 'kotlin.takeIf' call
  // Inline function 'kotlin.contracts.contract' call
  var tmp_3;
  // Inline function 'com.tuvi.core.CompatReport.json.<anonymous>' call
  if (hourA >= 0) {
    tmp_3 = hourA;
  } else {
    tmp_3 = null;
  }
  var tmp$ret$3 = tmp_3;
  var a = new PersonFull(la, ga, tmp_2, tmp$ret$3);
  var tmp_4 = new SolarDate(dayB, monthB, yearB);
  // Inline function 'kotlin.takeIf' call
  // Inline function 'kotlin.contracts.contract' call
  var tmp_5;
  // Inline function 'com.tuvi.core.CompatReport.json.<anonymous>' call
  if (hourB >= 0) {
    tmp_5 = hourB;
  } else {
    tmp_5 = null;
  }
  var tmp$ret$5 = tmp_5;
  var b = new PersonFull(lb, gb, tmp_4, tmp$ret$5);
  return this.jm(mode, a, b, viewYear);
};
protoOf(CompatReport).im = function (mode, na, ga, nb, gb) {
  if (mode === 'CHAMECON') {
    // Inline function 'kotlin.text.ifEmpty' call
    // Inline function 'kotlin.contracts.contract' call
    var tmp;
    // Inline function 'kotlin.text.isEmpty' call
    if (charSequenceLength(na) === 0) {
      // Inline function 'com.tuvi.core.CompatReport.labels.<anonymous>' call
      tmp = ga.equals(Gender_NAM_getInstance()) ? 'B\u1ED1' : 'M\u1EB9';
    } else {
      tmp = na;
    }
    var tmp_0 = tmp;
    // Inline function 'kotlin.text.ifEmpty' call
    // Inline function 'kotlin.contracts.contract' call
    var tmp_1;
    // Inline function 'kotlin.text.isEmpty' call
    if (charSequenceLength(nb) === 0) {
      // Inline function 'com.tuvi.core.CompatReport.labels.<anonymous>' call
      tmp_1 = 'Con';
    } else {
      tmp_1 = nb;
    }
    var tmp$ret$5 = tmp_1;
    return to(tmp_0, tmp$ret$5);
  }
  var da = !ga.equals(gb) ? ga.equals(Gender_NAM_getInstance()) ? 'B\u1EA1n nam' : 'B\u1EA1n n\u1EEF' : 'Ng\u01B0\u1EDDi th\u1EE9 nh\u1EA5t';
  var db = !ga.equals(gb) ? gb.equals(Gender_NAM_getInstance()) ? 'B\u1EA1n nam' : 'B\u1EA1n n\u1EEF' : 'Ng\u01B0\u1EDDi th\u1EE9 hai';
  // Inline function 'kotlin.text.ifEmpty' call
  // Inline function 'kotlin.contracts.contract' call
  var tmp_2;
  // Inline function 'kotlin.text.isEmpty' call
  if (charSequenceLength(na) === 0) {
    // Inline function 'com.tuvi.core.CompatReport.labels.<anonymous>' call
    tmp_2 = da;
  } else {
    tmp_2 = na;
  }
  var a = tmp_2;
  // Inline function 'kotlin.text.ifEmpty' call
  // Inline function 'kotlin.contracts.contract' call
  var tmp_3;
  // Inline function 'kotlin.text.isEmpty' call
  if (charSequenceLength(nb) === 0) {
    // Inline function 'com.tuvi.core.CompatReport.labels.<anonymous>' call
    tmp_3 = db;
  } else {
    tmp_3 = nb;
  }
  var b = tmp_3;
  return a === b ? to(a + ' (1)', b + ' (2)') : to(a, b);
};
protoOf(CompatReport).jm = function (mode, a, b, viewYear) {
  var lunA = LunarCalendar_instance.fb(a.ri_1).kb_1;
  var lunB = LunarCalendar_instance.fb(b.ri_1).kb_1;
  var scored;
  var percent;
  var verdict;
  var conclusion;
  if (mode === 'DOI') {
    var byYear = new CompatSection('Theo n\u0103m sinh', Compatibility_getInstance().ok(new Person(lunA, a.qi_1), new Person(lunB, b.qi_1)).gk_1);
    scored = listOfNotNull([byYear, CompatDeep_getInstance().jj(a, b), CompatDeep_getInstance().mj(a, b, viewYear)]);
    var r = CompatJson_instance.ck(a, b, viewYear);
    percent = r.wj_1;
    verdict = r.xj_1;
    conclusion = CompatDeep_getInstance().vj(r.wj_1);
  } else {
    var r_0 = CompatParent_instance.ck(a, b, viewYear);
    scored = r_0.fk_1;
    percent = r_0.dk_1;
    verdict = r_0.ek_1;
    conclusion = CompatParent_instance.vj(r_0.dk_1);
  }
  // Inline function 'kotlin.collections.flatMap' call
  // Inline function 'kotlin.collections.flatMapTo' call
  var this_0 = scored;
  var destination = ArrayList_init_$Create$();
  var tmp0_iterator = this_0.g();
  while (tmp0_iterator.h()) {
    var element = tmp0_iterator.i();
    // Inline function 'com.tuvi.core.CompatReport.build.<anonymous>' call
    var list = element.ui_1;
    addAll(destination, list);
  }
  var all = destination;
  // Inline function 'kotlin.collections.filter' call
  // Inline function 'kotlin.collections.filterTo' call
  var destination_0 = ArrayList_init_$Create$();
  var tmp0_iterator_0 = all.g();
  while (tmp0_iterator_0.h()) {
    var element_0 = tmp0_iterator_0.i();
    // Inline function 'com.tuvi.core.CompatReport.build.<anonymous>' call
    if (element_0.bj_1.equals(Verdict_TOT_getInstance())) {
      destination_0.e(element_0);
    }
  }
  var strengths = take(destination_0, 3);
  // Inline function 'kotlin.collections.filter' call
  // Inline function 'kotlin.collections.filterTo' call
  var destination_1 = ArrayList_init_$Create$();
  var tmp0_iterator_1 = all.g();
  while (tmp0_iterator_1.h()) {
    var element_1 = tmp0_iterator_1.i();
    // Inline function 'com.tuvi.core.CompatReport.build.<anonymous>' call
    if (element_1.bj_1.equals(Verdict_XAU_getInstance())) {
      destination_1.e(element_1);
    }
  }
  var nurture = take(destination_1, 2);
  var sb = new StringBuilder('{');
  build$key(sb, 'mode');
  sb.m5(ChartJson_instance.y8(mode));
  build$key(sb, 'percent');
  sb.e6(percent);
  build$key(sb, 'verdict');
  sb.m5(ChartJson_instance.y8(verdict));
  build$key(sb, 'conclusion');
  sb.m5(ChartJson_instance.y8(conclusion));
  build$key(sb, 'a');
  sb.m5(build$person(a, lunA));
  build$key(sb, 'b');
  sb.m5(build$person(b, lunB));
  build$key(sb, 'strengths');
  sb.m5(joinToString_0(strengths, ',', '[', ']', VOID, VOID, CompatReport$build$lambda(mode)));
  build$key(sb, 'nurture');
  sb.m5(joinToString_0(nurture, ',', '[', ']', VOID, VOID, CompatReport$build$lambda_0(mode)));
  build$key(sb, 'sections');
  sb.m5(joinToString_0(scored, ',', '[', ']', VOID, VOID, CompatReport$build$lambda_1(mode)));
  // Inline function 'kotlin.collections.mutableListOf' call
  var extra = ArrayList_init_$Create$();
  if (mode === 'DOI') {
    var years = CompatDeep_getInstance().tj(a, b, viewYear, 5);
    build$key(sb, 'weddingYears');
    sb.m5(joinToString_0(years, ',', '[', ']'));
    build$key(sb, 'weddingFrom');
    sb.e6(viewYear);
    // Inline function 'kotlin.collections.plusAssign' call
    var element_2 = CompatDeep_getInstance().lj(a, b, viewYear);
    extra.e(element_2);
    // Inline function 'kotlin.collections.plusAssign' call
    var element_3 = CompatDeep_getInstance().lj(a, b, viewYear + 1 | 0);
    extra.e(element_3);
    var tmp0_safe_receiver = CompatDeep_getInstance().sj(a, b, viewYear);
    if (tmp0_safe_receiver == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      // Inline function 'kotlin.contracts.contract' call
      extra.e(tmp0_safe_receiver);
    }
    var tmp1_safe_receiver = CompatDeep_getInstance().uj(a, b, viewYear);
    if (tmp1_safe_receiver == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      // Inline function 'kotlin.contracts.contract' call
      extra.e(tmp1_safe_receiver);
    }
  } else {
    var tmp2_safe_receiver = CompatDeep_getInstance().sj(a, b, viewYear);
    if (tmp2_safe_receiver == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      // Inline function 'kotlin.contracts.contract' call
      var element_4 = new CompatSection('V\u1EADn hi\u1EC7n t\u1EA1i', tmp2_safe_receiver.ui_1);
      extra.e(element_4);
    }
  }
  build$key(sb, 'extra');
  sb.m5(joinToString_0(extra, ',', '[', ']', VOID, VOID, CompatReport$build$lambda_2(mode)));
  build$key(sb, 'palaces');
  var tmp = CompatPalaces_getInstance().ll(mode, a, b, viewYear);
  sb.m5(joinToString_0(tmp, ',', '[', ']', VOID, VOID, CompatReport$build$lambda_3));
  build$key(sb, 'hasCharts');
  sb.d6(!(a.si_1 == null) && !(b.si_1 == null));
  return sb.n5(_Char___init__impl__6a9atx(125)).toString();
};
var CompatReport_instance;
function CompatReport_getInstance() {
  if (CompatReport_instance == null)
    new CompatReport();
  return CompatReport_instance;
}
function T(star, palace, bright, text) {
  this.km_1 = star;
  this.lm_1 = palace;
  this.mm_1 = bright;
  this.nm_1 = text;
}
protoOf(T).toString = function () {
  return 'T(star=' + this.km_1 + ', palace=' + this.lm_1 + ', bright=' + this.mm_1 + ', text=' + this.nm_1 + ')';
};
protoOf(T).hashCode = function () {
  var result = getStringHashCode(this.km_1);
  result = imul_0(result, 31) + getStringHashCode(this.lm_1) | 0;
  result = imul_0(result, 31) + getBooleanHashCode(this.mm_1) | 0;
  result = imul_0(result, 31) + getStringHashCode(this.nm_1) | 0;
  return result;
};
protoOf(T).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof T))
    return false;
  var tmp0_other_with_cast = other instanceof T ? other : THROW_CCE();
  if (!(this.km_1 === tmp0_other_with_cast.km_1))
    return false;
  if (!(this.lm_1 === tmp0_other_with_cast.lm_1))
    return false;
  if (!(this.mm_1 === tmp0_other_with_cast.mm_1))
    return false;
  if (!(this.nm_1 === tmp0_other_with_cast.nm_1))
    return false;
  return true;
};
function CompatStarTexts() {
  CompatStarTexts_instance = this;
  this.hl_1 = mapOf([to('TU_VI', 'T\u1EED Vi'), to('THIEN_CO', 'Thi\xEAn C\u01A1'), to('THAI_DUONG', 'Th\xE1i D\u01B0\u01A1ng'), to('VU_KHUC', 'V\u0169 Kh\xFAc'), to('THIEN_DONG', 'Thi\xEAn \u0110\u1ED3ng'), to('LIEM_TRINH', 'Li\xEAm Trinh'), to('THIEN_PHU', 'Thi\xEAn Ph\u1EE7'), to('THAI_AM', 'Th\xE1i \xC2m'), to('THAM_LANG', 'Tham Lang'), to('CU_MON', 'C\u1EF1 M\xF4n'), to('THIEN_TUONG', 'Thi\xEAn T\u01B0\u1EDBng'), to('THIEN_LUONG', 'Thi\xEAn L\u01B0\u01A1ng'), to('THAT_SAT', 'Th\u1EA5t S\xE1t'), to('PHA_QUAN', 'Ph\xE1 Qu\xE2n')]);
  this.il_1 = listOf_0([new T('TU_VI', 'M\u1EC7nh', true, '\u1EDE cung M\u1EC7nh, T\u1EED Vi g\u1EE3i ng\u01B0\u1EDDi bi\u1EBFt \u0111\u1EE9ng ra g\xE1nh vi\u1EC7c chung v\xE0 t\u1EA1o c\u1EA3m gi\xE1c c\xF3 ng\u01B0\u1EDDi d\u1EABn d\u1EAFt.'), new T('TU_VI', 'M\u1EC7nh', false, '\u1EDE cung M\u1EC7nh, T\u1EED Vi g\u1EE3i xu h\u01B0\u1EDBng d\u1EC5 t\u1EF1 \xE1i khi \xFD ki\u1EBFn kh\xF4ng \u0111\u01B0\u1EE3c coi tr\u1ECDng.'), new T('TU_VI', 'Phu Th\xEA', true, 'Trong cung Phu Th\xEA, T\u1EED Vi g\u1EE3i ng\u01B0\u1EDDi mong b\u1EA1n \u0111\u1EDDi t\xF4n tr\u1ECDng n\u0103ng l\u1EF1c t\u1ED5 ch\u1EE9c v\xE0 c\xF9ng b\xE0n vi\u1EC7c l\u1EDBn.'), new T('TU_VI', 'Phu Th\xEA', false, 'Trong cung Phu Th\xEA, T\u1EED Vi g\u1EE3i xu h\u01B0\u1EDBng c\xF3 th\u1EC3 mu\u1ED1n n\u1EAFm quy\u1EC1n quy\u1EBFt \u0111\u1ECBnh, c\u1EA7n chia s\u1EBB ti\u1EBFng n\xF3i.'), new T('TU_VI', 'T\u1EED T\u1EE9c', true, 'Khi x\xE9t cung T\u1EED T\u1EE9c, T\u1EED Vi g\u1EE3i ng\u01B0\u1EDDi mu\u1ED1n con c\xF3 tr\xE1ch nhi\u1EC7m v\xE0 d\xE1m nh\u1EADn ph\u1EA7n vi\u1EC7c ph\xF9 h\u1EE3p.'), new T('TU_VI', 'T\u1EED T\u1EE9c', false, 'Khi x\xE9t cung T\u1EED T\u1EE9c, T\u1EED Vi g\u1EE3i xu h\u01B0\u1EDBng d\u1EC5 \u0111\u1EB7t k\u1EF3 v\u1ECDng cao, n\xEAn c\xF4ng nh\u1EADn ti\u1EBFn b\u1ED9 nh\u1ECF c\u1EE7a con.'), new T('TU_VI', 'Ph\u1EE5 M\u1EABu', true, 'V\u1EDBi cung Ph\u1EE5 M\u1EABu, T\u1EED Vi g\u1EE3i ng\u01B0\u1EDDi nh\xECn cha m\u1EB9 nh\u01B0 \u0111i\u1EC3m t\u1EF1a c\xF3 uy t\xEDn v\xE0 kinh nghi\u1EC7m.'), new T('TU_VI', 'Ph\u1EE5 M\u1EABu', false, 'V\u1EDBi cung Ph\u1EE5 M\u1EABu, T\u1EED Vi g\u1EE3i xu h\u01B0\u1EDBng c\xF3 th\u1EC3 th\u1EA5y \xE1p l\u1EF1c tr\u01B0\u1EDBc k\u1EF3 v\u1ECDng gia \u0111\xECnh, c\u1EA7n n\xF3i r\xF5 l\u1EF1a ch\u1ECDn ri\xEAng.'), new T('THIEN_CO', 'M\u1EC7nh', true, '\u1EDE cung M\u1EC7nh, Thi\xEAn C\u01A1 g\u1EE3i ng\u01B0\u1EDDi nh\u1EA1y v\u1EDBi thay \u0111\u1ED5i v\xE0 kh\xE9o t\xECm ph\u01B0\u01A1ng \xE1n khi k\u1EBF ho\u1EA1ch g\u1EB7p tr\u1EDF ng\u1EA1i.'), new T('THIEN_CO', 'M\u1EC7nh', false, '\u1EDE cung M\u1EC7nh, Thi\xEAn C\u01A1 g\u1EE3i xu h\u01B0\u1EDBng d\u1EC5 ngh\u0129 qu\xE1 nhi\u1EC1u r\u1ED3i \u0111\u1ED5i quy\u1EBFt \u0111\u1ECBnh gi\u1EEFa ch\u1EEBng.'), new T('THIEN_CO', 'Phu Th\xEA', true, 'Trong cung Phu Th\xEA, Thi\xEAn C\u01A1 g\u1EE3i ng\u01B0\u1EDDi th\xEDch b\u1EA1n \u0111\u1EDDi ch\u1ECBu trao \u0111\u1ED5i, c\xF9ng t\xECm c\xE1ch gi\u1EA3i quy\u1EBFt vi\u1EC7c nh\xE0.'), new T('THIEN_CO', 'Phu Th\xEA', false, 'Trong cung Phu Th\xEA, Thi\xEAn C\u01A1 g\u1EE3i xu h\u01B0\u1EDBng c\xF3 th\u1EC3 suy di\u1EC5n t\u1EEB im l\u1EB7ng, n\xEAn h\u1ECFi th\u1EB3ng thay v\xEC \u0111o\xE1n.'), new T('THIEN_CO', 'T\u1EED T\u1EE9c', true, 'Khi x\xE9t cung T\u1EED T\u1EE9c, Thi\xEAn C\u01A1 g\u1EE3i ng\u01B0\u1EDDi khuy\u1EBFn kh\xEDch con t\xF2 m\xF2, h\u1ECDc b\u1EB1ng c\xE2u h\u1ECFi v\xE0 th\u1EED nghi\u1EC7m.'), new T('THIEN_CO', 'T\u1EED T\u1EE9c', false, 'Khi x\xE9t cung T\u1EED T\u1EE9c, Thi\xEAn C\u01A1 g\u1EE3i xu h\u01B0\u1EDBng d\u1EC5 lo tr\u01B0\u1EDBc m\u1ECDi r\u1EE7i ro, n\xEAn \u0111\u1EC3 con t\u1EF1 x\u1EED l\xFD vi\u1EC7c v\u1EEBa s\u1EE9c.'), new T('THIEN_CO', 'Ph\u1EE5 M\u1EABu', true, 'V\u1EDBi cung Ph\u1EE5 M\u1EABu, Thi\xEAn C\u01A1 g\u1EE3i ng\u01B0\u1EDDi nh\u1EDB nh\u1EEFng l\u1EDDi ch\u1EC9 d\u1EABn th\u1EF1c t\u1EBF v\xE0 s\u1EF1 th\xE1o v\xE1t c\u1EE7a cha m\u1EB9.'), new T('THIEN_CO', 'Ph\u1EE5 M\u1EABu', false, 'V\u1EDBi cung Ph\u1EE5 M\u1EABu, Thi\xEAn C\u01A1 g\u1EE3i xu h\u01B0\u1EDBng c\xF3 th\u1EC3 lo thay cho cha m\u1EB9 qu\xE1 m\u1EE9c, n\xEAn h\u1ECFi h\u1ECD th\u1EADt s\u1EF1 c\u1EA7n g\xEC.'), new T('THAI_DUONG', 'M\u1EC7nh', true, '\u1EDE cung M\u1EC7nh, Th\xE1i D\u01B0\u01A1ng g\u1EE3i ng\u01B0\u1EDDi c\u1EDFi m\u1EDF, s\u1EB5n l\xF2ng gi\xFAp \u0111\u1EE1 v\xE0 truy\u1EC1n n\u0103ng l\u01B0\u1EE3ng cho t\u1EADp th\u1EC3.'), new T('THAI_DUONG', 'M\u1EC7nh', false, '\u1EDE cung M\u1EC7nh, Th\xE1i D\u01B0\u01A1ng g\u1EE3i xu h\u01B0\u1EDBng c\xF3 th\u1EC3 d\xE0nh qu\xE1 nhi\u1EC1u th\u1EDDi gian b\xEAn ngo\xE0i m\xE0 \xEDt ngh\u1EC9 ng\u01A1i.'), new T('THAI_DUONG', 'Phu Th\xEA', true, 'Trong cung Phu Th\xEA, Th\xE1i D\u01B0\u01A1ng g\u1EE3i ng\u01B0\u1EDDi mu\u1ED1n m\u1ED1i quan h\u1EC7 r\xF5 r\xE0ng, ch\xE2n th\xE0nh v\xE0 \u0111\u01B0\u1EE3c c\xF9ng nhau ho\u1EA1t \u0111\u1ED9ng.'), new T('THAI_DUONG', 'Phu Th\xEA', false, 'Trong cung Phu Th\xEA, Th\xE1i D\u01B0\u01A1ng g\u1EE3i xu h\u01B0\u1EDBng d\u1EC5 n\xF3i nhanh khi n\xF3ng gi\u1EADn, n\xEAn ch\u1EDD \u0111\u1ED1i ph\u01B0\u01A1ng tr\xECnh b\xE0y h\u1EBFt.'), new T('THAI_DUONG', 'T\u1EED T\u1EE9c', true, 'Khi x\xE9t cung T\u1EED T\u1EE9c, Th\xE1i D\u01B0\u01A1ng g\u1EE3i ng\u01B0\u1EDDi kh\xEDch l\u1EC7 con m\u1EA1nh d\u1EA1n th\u1EC3 hi\u1EC7n n\u0103ng l\u1EF1c v\xE0 k\u1EBFt b\u1EA1n.'), new T('THAI_DUONG', 'T\u1EED T\u1EE9c', false, 'Khi x\xE9t cung T\u1EED T\u1EE9c, Th\xE1i D\u01B0\u01A1ng g\u1EE3i xu h\u01B0\u1EDBng c\xF3 th\u1EC3 v\xF4 t\xECnh th\xFAc con ph\u1EA3i n\u1ED5i b\u1EADt, c\u1EA7n t\xF4n tr\u1ECDng nh\u1ECBp ri\xEAng.'), new T('THAI_DUONG', 'Ph\u1EE5 M\u1EABu', true, 'V\u1EDBi cung Ph\u1EE5 M\u1EABu, Th\xE1i D\u01B0\u01A1ng g\u1EE3i ng\u01B0\u1EDDi \u0111\xE1nh gi\xE1 cao s\u1EF1 nhi\u1EC7t t\xECnh v\xE0 nh\u1EEFng l\u1EDDi \u0111\u1ED9ng vi\xEAn t\u1EEB cha m\u1EB9.'), new T('THAI_DUONG', 'Ph\u1EE5 M\u1EABu', false, 'V\u1EDBi cung Ph\u1EE5 M\u1EABu, Th\xE1i D\u01B0\u01A1ng g\u1EE3i xu h\u01B0\u1EDBng c\xF3 th\u1EC3 \xEDt nh\u1EADn ra n\u1ED7i m\u1EC7t c\u1EE7a cha m\u1EB9, n\xEAn h\u1ECFi han khi h\u1ECD im l\u1EB7ng.'), new T('VU_KHUC', 'M\u1EC7nh', true, '\u1EDE cung M\u1EC7nh, V\u0169 Kh\xFAc g\u1EE3i ng\u01B0\u1EDDi th\u1EF1c t\u1EBF, bi\u1EBFt c\xE2n \u0111\u1ED1i ngu\u1ED3n l\u1EF1c v\xE0 l\xE0m vi\u1EC7c c\xF3 m\u1EE5c ti\xEAu.'), new T('VU_KHUC', 'M\u1EC7nh', false, '\u1EDE cung M\u1EC7nh, V\u0169 Kh\xFAc g\u1EE3i xu h\u01B0\u1EDBng d\u1EC5 gi\u1EEF c\u1EA3m x\xFAc trong l\xF2ng khi\u1EBFn ng\u01B0\u1EDDi th\xE2n kh\xF3 hi\u1EC3u.'), new T('VU_KHUC', 'Phu Th\xEA', true, 'Trong cung Phu Th\xEA, V\u0169 Kh\xFAc g\u1EE3i ng\u01B0\u1EDDi coi tr\u1ECDng s\u1EF1 \u0111\xE1ng tin trong chi ti\xEAu v\xE0 cam k\u1EBFt l\xE2u d\xE0i.'), new T('VU_KHUC', 'Phu Th\xEA', false, 'Trong cung Phu Th\xEA, V\u0169 Kh\xFAc g\u1EE3i xu h\u01B0\u1EDBng c\xF3 th\u1EC3 d\xF9ng l\xFD l\u1EBD t\xE0i ch\xEDnh thay cho l\u1EDDi an \u1EE7i, c\u1EA7n l\u1EAFng nghe tr\u01B0\u1EDBc.'), new T('VU_KHUC', 'T\u1EED T\u1EE9c', true, 'Khi x\xE9t cung T\u1EED T\u1EE9c, V\u0169 Kh\xFAc g\u1EE3i ng\u01B0\u1EDDi d\u1EA1y con qu\u1EA3n l\xFD ti\u1EC1n v\xE0 ho\xE0n th\xE0nh tr\xE1ch nhi\u1EC7m nh\u1ECF.'), new T('VU_KHUC', 'T\u1EED T\u1EE9c', false, 'Khi x\xE9t cung T\u1EED T\u1EE9c, V\u0169 Kh\xFAc g\u1EE3i xu h\u01B0\u1EDBng d\u1EC5 \u0111\xE1nh gi\xE1 con qua k\u1EBFt qu\u1EA3, n\xEAn khen c\u1EA3 qu\xE1 tr\xECnh c\u1ED1 g\u1EAFng.'), new T('VU_KHUC', 'Ph\u1EE5 M\u1EABu', true, 'V\u1EDBi cung Ph\u1EE5 M\u1EABu, V\u0169 Kh\xFAc g\u1EE3i ng\u01B0\u1EDDi nh\u1EADn ra t\xECnh th\u01B0\u01A1ng qua vi\u1EC7c cha m\u1EB9 vun v\xE9n, ti\u1EBFt ki\u1EC7m.'), new T('VU_KHUC', 'Ph\u1EE5 M\u1EABu', false, 'V\u1EDBi cung Ph\u1EE5 M\u1EABu, V\u0169 Kh\xFAc g\u1EE3i xu h\u01B0\u1EDBng c\xF3 th\u1EC3 kh\xF3 n\xF3i l\u1EDDi bi\u1EBFt \u01A1n, n\xEAn b\xE0y t\u1ECF b\u1EB1ng c\xE2u n\xF3i c\u1EE5 th\u1EC3.'), new T('THIEN_DONG', 'M\u1EC7nh', true, '\u1EDE cung M\u1EC7nh, Thi\xEAn \u0110\u1ED3ng g\u1EE3i ng\u01B0\u1EDDi d\u1EC5 t\u1EA1o kh\xF4ng kh\xED vui v\u1EBB v\xE0 h\xF2a gi\u1EA3i c\u0103ng th\u1EB3ng.'), new T('THIEN_DONG', 'M\u1EC7nh', false, '\u1EDE cung M\u1EC7nh, Thi\xEAn \u0110\u1ED3ng g\u1EE3i xu h\u01B0\u1EDBng c\xF3 th\u1EC3 tr\xEC ho\xE3n quy\u1EBFt \u0111\u1ECBnh kh\xF3 v\xEC ng\u1EA1i m\u1EA5t h\xF2a kh\xED.'), new T('THIEN_DONG', 'Phu Th\xEA', true, 'Trong cung Phu Th\xEA, Thi\xEAn \u0110\u1ED3ng g\u1EE3i ng\u01B0\u1EDDi th\xEDch chia s\u1EBB ni\u1EC1m vui gi\u1EA3n d\u1ECB v\xE0 gi\u1EEF b\u1EA7u kh\xF4ng kh\xED nh\u1EB9 nh\xE0ng.'), new T('THIEN_DONG', 'Phu Th\xEA', false, 'Trong cung Phu Th\xEA, Thi\xEAn \u0110\u1ED3ng g\u1EE3i xu h\u01B0\u1EDBng d\u1EC5 nh\u01B0\u1EDDng cho qua chuy\u1EC7n r\u1ED3i t\xEDch t\u1EE5 b\u1EA5t m\xE3n.'), new T('THIEN_DONG', 'T\u1EED T\u1EE9c', true, 'Khi x\xE9t cung T\u1EED T\u1EE9c, Thi\xEAn \u0110\u1ED3ng g\u1EE3i ng\u01B0\u1EDDi bi\u1EBFt ch\u01A1i c\xF9ng con v\xE0 t\u1EA1o nhi\u1EC1u k\xFD \u1EE9c \u1EA5m \xE1p.'), new T('THIEN_DONG', 'T\u1EED T\u1EE9c', false, 'Khi x\xE9t cung T\u1EED T\u1EE9c, Thi\xEAn \u0110\u1ED3ng g\u1EE3i xu h\u01B0\u1EDBng c\xF3 th\u1EC3 chi\u1EC1u con qu\xE1 m\u1EE9c, c\u1EA7n gi\u1EEF gi\u1EDBi h\u1EA1n nh\u1EA5t qu\xE1n.'), new T('THIEN_DONG', 'Ph\u1EE5 M\u1EABu', true, 'V\u1EDBi cung Ph\u1EE5 M\u1EABu, Thi\xEAn \u0110\u1ED3ng g\u1EE3i ng\u01B0\u1EDDi nh\u1EDB s\u1EF1 d\u1ECBu d\xE0ng v\xE0 ti\u1EBFng c\u01B0\u1EDDi trong gia \u0111\xECnh.'), new T('THIEN_DONG', 'Ph\u1EE5 M\u1EABu', false, 'V\u1EDBi cung Ph\u1EE5 M\u1EABu, Thi\xEAn \u0110\u1ED3ng g\u1EE3i xu h\u01B0\u1EDBng c\xF3 th\u1EC3 n\xE9 chuy\u1EC7n nghi\xEAm t\xFAc v\u1EDBi cha m\u1EB9, n\xEAn l\u1EF1a l\xFAc b\xECnh t\u0129nh \u0111\u1EC3 n\xF3i.'), new T('LIEM_TRINH', 'M\u1EC7nh', true, '\u1EDE cung M\u1EC7nh, Li\xEAm Trinh g\u1EE3i ng\u01B0\u1EDDi gi\u1EEF nguy\xEAn t\u1EAFc v\xE0 \xFD th\u1EE9c r\xF5 gi\u1EDBi h\u1EA1n c\u1EE7a b\u1EA3n th\xE2n.'), new T('LIEM_TRINH', 'M\u1EC7nh', false, '\u1EDE cung M\u1EC7nh, Li\xEAm Trinh g\u1EE3i xu h\u01B0\u1EDBng d\u1EC5 ph\u1EA3n \u1EE9ng m\u1EA1nh khi c\u1EA3m th\u1EA5y b\u1ECB xem nh\u1EB9.'), new T('LIEM_TRINH', 'Phu Th\xEA', true, 'Trong cung Phu Th\xEA, Li\xEAm Trinh g\u1EE3i ng\u01B0\u1EDDi \u0111\u1EC1 cao s\u1EF1 chung th\u1EE7y, minh b\u1EA1ch v\xE0 l\u1EDDi h\u1EE9a c\u1EE5 th\u1EC3.'), new T('LIEM_TRINH', 'Phu Th\xEA', false, 'Trong cung Phu Th\xEA, Li\xEAm Trinh g\u1EE3i xu h\u01B0\u1EDBng c\xF3 th\u1EC3 ki\u1EC3m so\xE1t v\xEC b\u1EA5t an, c\u1EA7n th\u1ECFa thu\u1EADn ranh gi\u1EDBi c\xF4ng b\u1EB1ng.'), new T('LIEM_TRINH', 'T\u1EED T\u1EE9c', true, 'Khi x\xE9t cung T\u1EED T\u1EE9c, Li\xEAm Trinh g\u1EE3i ng\u01B0\u1EDDi d\u1EA1y con trung th\u1EF1c v\xE0 bi\u1EBFt ch\u1ECBu tr\xE1ch nhi\u1EC7m v\u1EC1 h\xE0nh \u0111\u1ED9ng.'), new T('LIEM_TRINH', 'T\u1EED T\u1EE9c', false, 'Khi x\xE9t cung T\u1EED T\u1EE9c, Li\xEAm Trinh g\u1EE3i xu h\u01B0\u1EDBng d\u1EC5 nghi\xEAm kh\u1EAFc khi tr\u1EBB m\u1EAFc l\u1ED7i, n\xEAn h\u1ECFi nguy\xEAn nh\xE2n tr\u01B0\u1EDBc.'), new T('LIEM_TRINH', 'Ph\u1EE5 M\u1EABu', true, 'V\u1EDBi cung Ph\u1EE5 M\u1EABu, Li\xEAm Trinh g\u1EE3i ng\u01B0\u1EDDi coi tr\u1ECDng n\u1EC1 n\u1EBFp v\xE0 nh\u1EEFng gi\xE1 tr\u1ECB cha m\u1EB9 truy\u1EC1n l\u1EA1i.'), new T('LIEM_TRINH', 'Ph\u1EE5 M\u1EABu', false, 'V\u1EDBi cung Ph\u1EE5 M\u1EABu, Li\xEAm Trinh g\u1EE3i xu h\u01B0\u1EDBng c\xF3 th\u1EC3 s\u1EE3 tr\xE1i \xFD cha m\u1EB9, c\u1EA7n tr\xECnh b\xE0y l\u1EF1a ch\u1ECDn ri\xEAng b\u1EB1ng s\u1EF1 t\xF4n tr\u1ECDng.'), new T('THIEN_PHU', 'M\u1EC7nh', true, '\u1EDE cung M\u1EC7nh, Thi\xEAn Ph\u1EE7 g\u1EE3i ng\u01B0\u1EDDi chu to\xE0n, bi\u1EBFt d\u1EF1 ph\xF2ng v\xE0 gi\u1EEF nh\u1ECBp s\u1ED1ng \u1ED5n \u0111\u1ECBnh.'), new T('THIEN_PHU', 'M\u1EC7nh', false, '\u1EDE cung M\u1EC7nh, Thi\xEAn Ph\u1EE7 g\u1EE3i xu h\u01B0\u1EDBng d\u1EC5 th\u1EADn tr\u1ECDng qu\xE1 m\u1EE9c tr\u01B0\u1EDBc c\u01A1 h\u1ED9i m\u1EDBi.'), new T('THIEN_PHU', 'Phu Th\xEA', true, 'Trong cung Phu Th\xEA, Thi\xEAn Ph\u1EE7 g\u1EE3i ng\u01B0\u1EDDi mu\u1ED1n x\xE2y d\u1EF1ng m\xE1i \u1EA5m b\u1EC1n v\u1EEFng v\xE0 c\xF3 k\u1EBF ho\u1EA1ch chung.'), new T('THIEN_PHU', 'Phu Th\xEA', false, 'Trong cung Phu Th\xEA, Thi\xEAn Ph\u1EE7 g\u1EE3i xu h\u01B0\u1EDBng c\xF3 th\u1EC3 gi\u1EEF th\xF3i quen c\u0169 qu\xE1 ch\u1EB7t, n\xEAn \u0111\u1EC3 hai ng\u01B0\u1EDDi c\xF9ng th\u1EED c\xE1ch m\u1EDBi.'), new T('THIEN_PHU', 'T\u1EED T\u1EE9c', true, 'Khi x\xE9t cung T\u1EED T\u1EE9c, Thi\xEAn Ph\u1EE7 g\u1EE3i ng\u01B0\u1EDDi ch\u0103m lo \u0111\u1EA7y \u0111\u1EE7 \u0111i\u1EC1u ki\u1EC7n h\u1ECDc t\u1EADp v\xE0 sinh ho\u1EA1t cho con.'), new T('THIEN_PHU', 'T\u1EED T\u1EE9c', false, 'Khi x\xE9t cung T\u1EED T\u1EE9c, Thi\xEAn Ph\u1EE7 g\u1EE3i xu h\u01B0\u1EDBng c\xF3 th\u1EC3 l\xE0m thay qu\xE1 nhi\u1EC1u, n\xEAn giao con nhi\u1EC7m v\u1EE5 ph\xF9 h\u1EE3p tu\u1ED5i.'), new T('THIEN_PHU', 'Ph\u1EE5 M\u1EABu', true, 'V\u1EDBi cung Ph\u1EE5 M\u1EABu, Thi\xEAn Ph\u1EE7 g\u1EE3i ng\u01B0\u1EDDi tr\xE2n tr\u1ECDng c\xF4ng s\u1EE9c cha m\u1EB9 d\xE0nh d\u1EE5m cho gia \u0111\xECnh.'), new T('THIEN_PHU', 'Ph\u1EE5 M\u1EABu', false, 'V\u1EDBi cung Ph\u1EE5 M\u1EABu, Thi\xEAn Ph\u1EE7 g\u1EE3i xu h\u01B0\u1EDBng c\xF3 th\u1EC3 b\u1EA5t \u0111\u1ED3ng khi ch\u1ECDn l\u1ED1i s\u1ED1ng kh\xE1c cha m\u1EB9, n\xEAn gi\u1EA3i th\xEDch k\u1EBF ho\u1EA1ch r\xF5 r\xE0ng.'), new T('THAI_AM', 'M\u1EC7nh', true, '\u1EDE cung M\u1EC7nh, Th\xE1i \xC2m g\u1EE3i ng\u01B0\u1EDDi tinh t\u1EBF, bi\u1EBFt l\u1EAFng nghe v\xE0 quan t\xE2m \u0111\u1EBFn c\u1EA3m x\xFAc ng\u01B0\u1EDDi kh\xE1c.'), new T('THAI_AM', 'M\u1EC7nh', false, '\u1EDE cung M\u1EC7nh, Th\xE1i \xC2m g\u1EE3i xu h\u01B0\u1EDBng d\u1EC5 suy ngh\u0129 v\xF2ng quanh khi kh\xF4ng \u0111\u01B0\u1EE3c h\u1ED3i \u0111\xE1p.'), new T('THAI_AM', 'Phu Th\xEA', true, 'Trong cung Phu Th\xEA, Th\xE1i \xC2m g\u1EE3i ng\u01B0\u1EDDi mong s\u1EF1 th\u1EA5u hi\u1EC3u qua nh\u1EEFng c\u1EED ch\u1EC9 nh\u1ECF v\xE0 th\u1EDDi gian ri\xEAng.'), new T('THAI_AM', 'Phu Th\xEA', false, 'Trong cung Phu Th\xEA, Th\xE1i \xC2m g\u1EE3i xu h\u01B0\u1EDBng c\xF3 th\u1EC3 im l\u1EB7ng khi bu\u1ED3n, n\xEAn n\xF3i r\xF5 nhu c\u1EA7u \u0111\u01B0\u1EE3c quan t\xE2m.'), new T('THAI_AM', 'T\u1EED T\u1EE9c', true, 'Khi x\xE9t cung T\u1EED T\u1EE9c, Th\xE1i \xC2m g\u1EE3i ng\u01B0\u1EDDi nh\u1EA1y v\u1EDBi t\xE2m tr\u1EA1ng c\u1EE7a con v\xE0 t\u1EA1o kh\xF4ng gian an to\xE0n \u0111\u1EC3 chia s\u1EBB.'), new T('THAI_AM', 'T\u1EED T\u1EE9c', false, 'Khi x\xE9t cung T\u1EED T\u1EE9c, Th\xE1i \xC2m g\u1EE3i xu h\u01B0\u1EDBng d\u1EC5 lo thay con, n\xEAn h\u1ECFi con mu\u1ED1n \u0111\u01B0\u1EE3c nghe hay \u0111\u01B0\u1EE3c gi\xFAp.'), new T('THAI_AM', 'Ph\u1EE5 M\u1EABu', true, 'V\u1EDBi cung Ph\u1EE5 M\u1EABu, Th\xE1i \xC2m g\u1EE3i ng\u01B0\u1EDDi ghi nh\u1EDB nh\u1EEFng ch\u0103m s\xF3c l\u1EB7ng th\u1EA7m c\u1EE7a cha m\u1EB9.'), new T('THAI_AM', 'Ph\u1EE5 M\u1EABu', false, 'V\u1EDBi cung Ph\u1EE5 M\u1EABu, Th\xE1i \xC2m g\u1EE3i xu h\u01B0\u1EDBng c\xF3 th\u1EC3 m\u1EB7c \u0111\u1ECBnh cha m\u1EB9 lu\xF4n \u1ED5n, n\xEAn ch\u1EE7 \u0111\u1ED9ng h\u1ECFi th\u0103m s\u1EE9c kh\u1ECFe.'), new T('THAM_LANG', 'M\u1EC7nh', true, '\u1EDE cung M\u1EC7nh, Tham Lang g\u1EE3i ng\u01B0\u1EDDi n\u0103ng \u0111\u1ED9ng, d\u1EC5 k\u1EBFt n\u1ED1i v\xE0 th\xEDch h\u1ECDc t\u1EEB tr\u1EA3i nghi\u1EC7m m\u1EDBi.'), new T('THAM_LANG', 'M\u1EC7nh', false, '\u1EDE cung M\u1EC7nh, Tham Lang g\u1EE3i xu h\u01B0\u1EDBng d\u1EC5 ph\xE2n t\xE1n khi c\xF3 qu\xE1 nhi\u1EC1u \u0111i\u1EC1u h\u1EA5p d\u1EABn.'), new T('THAM_LANG', 'Phu Th\xEA', true, 'Trong cung Phu Th\xEA, Tham Lang g\u1EE3i ng\u01B0\u1EDDi mang \u0111\u1EBFn s\u1EF1 m\u1EDBi m\u1EBB qua c\xE1c ho\u1EA1t \u0111\u1ED9ng v\xE0 cu\u1ED9c g\u1EB7p g\u1EE1.'), new T('THAM_LANG', 'Phu Th\xEA', false, 'Trong cung Phu Th\xEA, Tham Lang g\u1EE3i xu h\u01B0\u1EDBng c\xF3 th\u1EC3 l\xE0m b\u1EA1n \u0111\u1EDDi b\u1EA5t an v\xEC l\u1ECBch giao du d\xE0y, c\u1EA7n minh b\u1EA1ch.'), new T('THAM_LANG', 'T\u1EED T\u1EE9c', true, 'Khi x\xE9t cung T\u1EED T\u1EE9c, Tham Lang g\u1EE3i ng\u01B0\u1EDDi khuy\u1EBFn kh\xEDch con kh\xE1m ph\xE1 nhi\u1EC1u s\u1EDF th\xEDch v\xE0 k\u1EF9 n\u0103ng.'), new T('THAM_LANG', 'T\u1EED T\u1EE9c', false, 'Khi x\xE9t cung T\u1EED T\u1EE9c, Tham Lang g\u1EE3i xu h\u01B0\u1EDBng d\u1EC5 x\u1EBFp l\u1ECBch con qu\xE1 d\xE0y, n\xEAn gi\u1EEF th\u1EDDi gian ch\u01A1i t\u1EF1 do.'), new T('THAM_LANG', 'Ph\u1EE5 M\u1EABu', true, 'V\u1EDBi cung Ph\u1EE5 M\u1EABu, Tham Lang g\u1EE3i ng\u01B0\u1EDDi th\u1EA5y \u1EDF cha m\u1EB9 tinh th\u1EA7n giao ti\u1EBFp v\xE0 th\xEDch nghi.'), new T('THAM_LANG', 'Ph\u1EE5 M\u1EABu', false, 'V\u1EDBi cung Ph\u1EE5 M\u1EABu, Tham Lang g\u1EE3i xu h\u01B0\u1EDBng c\xF3 th\u1EC3 \xEDt d\xE0nh th\u1EDDi gian ri\xEAng cho cha m\u1EB9, n\xEAn h\u1EB9n cu\u1ED9c tr\xF2 chuy\u1EC7n tr\u1ECDn v\u1EB9n.'), new T('CU_MON', 'M\u1EC7nh', true, '\u1EDE cung M\u1EC7nh, C\u1EF1 M\xF4n g\u1EE3i ng\u01B0\u1EDDi gi\u1ECFi \u0111\u1EB7t c\xE2u h\u1ECFi, ph\xE2n t\xEDch v\xE0 l\xE0m r\xF5 v\u1EA5n \u0111\u1EC1.'), new T('CU_MON', 'M\u1EC7nh', false, '\u1EDE cung M\u1EC7nh, C\u1EF1 M\xF4n g\u1EE3i xu h\u01B0\u1EDBng d\u1EC5 tranh lu\u1EADn \u0111\u1EC3 ch\u1EE9ng minh m\xECnh \u0111\xFAng h\u01A1n l\xE0 t\xECm gi\u1EA3i ph\xE1p.'), new T('CU_MON', 'Phu Th\xEA', true, 'Trong cung Phu Th\xEA, C\u1EF1 M\xF4n g\u1EE3i ng\u01B0\u1EDDi mu\u1ED1n hai ng\u01B0\u1EDDi n\xF3i r\xF5 suy ngh\u0129 tr\u01B0\u1EDBc quy\u1EBFt \u0111\u1ECBnh quan tr\u1ECDng.'), new T('CU_MON', 'Phu Th\xEA', false, 'Trong cung Phu Th\xEA, C\u1EF1 M\xF4n g\u1EE3i xu h\u01B0\u1EDBng c\xF3 th\u1EC3 b\u1EAFt b\u1EBB c\xE2u ch\u1EEF khi b\u1EA5t \u0111\u1ED3ng, n\xEAn nghe \xFD ch\xEDnh tr\u01B0\u1EDBc.'), new T('CU_MON', 'T\u1EED T\u1EE9c', true, 'Khi x\xE9t cung T\u1EED T\u1EE9c, C\u1EF1 M\xF4n g\u1EE3i ng\u01B0\u1EDDi khuy\u1EBFn kh\xEDch con gi\u1EA3i th\xEDch l\xFD do v\xE0 d\xE1m n\xEAu th\u1EAFc m\u1EAFc.'), new T('CU_MON', 'T\u1EED T\u1EE9c', false, 'Khi x\xE9t cung T\u1EED T\u1EE9c, C\u1EF1 M\xF4n g\u1EE3i xu h\u01B0\u1EDBng d\u1EC5 ch\u1EA5t v\u1EA5n d\xE0i khi con m\u1EAFc l\u1ED7i, n\xEAn cho tr\u1EBB th\u1EDDi gian tr\u1EA3 l\u1EDDi.'), new T('CU_MON', 'Ph\u1EE5 M\u1EABu', true, 'V\u1EDBi cung Ph\u1EE5 M\u1EABu, C\u1EF1 M\xF4n g\u1EE3i ng\u01B0\u1EDDi nh\u1EDB nh\u1EEFng l\u1EDDi d\u1EA1y v\xE0 cu\u1ED9c trao \u0111\u1ED5i th\u1EB3ng th\u1EAFn v\u1EDBi cha m\u1EB9.'), new T('CU_MON', 'Ph\u1EE5 M\u1EABu', false, 'V\u1EDBi cung Ph\u1EE5 M\u1EABu, C\u1EF1 M\xF4n g\u1EE3i xu h\u01B0\u1EDBng c\xF3 th\u1EC3 tranh c\xE3i v\u1EDBi cha m\u1EB9 v\xEC kh\xE1c quan \u0111i\u1EC3m, n\xEAn h\u1ECFi \u0111i\u1EC1u h\u1ECD lo.'), new T('THIEN_TUONG', 'M\u1EC7nh', true, '\u1EDE cung M\u1EC7nh, Thi\xEAn T\u01B0\u1EDBng g\u1EE3i ng\u01B0\u1EDDi coi tr\u1ECDng c\xF4ng b\u1EB1ng, bi\u1EBFt b\u1EA3o v\u1EC7 v\xE0 gi\u1EEF l\u1EDDi h\u1EE9a.'), new T('THIEN_TUONG', 'M\u1EC7nh', false, '\u1EDE cung M\u1EC7nh, Thi\xEAn T\u01B0\u1EDBng g\u1EE3i xu h\u01B0\u1EDBng d\u1EC5 \xF4m tr\xE1ch nhi\u1EC7m thay ng\u01B0\u1EDDi kh\xE1c m\xE0 qu\xEAn s\u1EE9c m\xECnh.'), new T('THIEN_TUONG', 'Phu Th\xEA', true, 'Trong cung Phu Th\xEA, Thi\xEAn T\u01B0\u1EDBng g\u1EE3i ng\u01B0\u1EDDi mu\u1ED1n chia s\u1EBB vi\u1EC7c nh\xE0 v\xE0 \u0111\u1ED1i x\u1EED minh b\u1EA1ch v\u1EDBi nhau.'), new T('THIEN_TUONG', 'Phu Th\xEA', false, 'Trong cung Phu Th\xEA, Thi\xEAn T\u01B0\u1EDBng g\u1EE3i xu h\u01B0\u1EDBng c\xF3 th\u1EC3 t\xEDnh to\xE1n \u0111\xFAng sai qu\xE1 k\u1EF9, n\xEAn linh ho\u1EA1t khi ng\u01B0\u1EDDi kia m\u1EC7t.'), new T('THIEN_TUONG', 'T\u1EED T\u1EE9c', true, 'Khi x\xE9t cung T\u1EED T\u1EE9c, Thi\xEAn T\u01B0\u1EDBng g\u1EE3i ng\u01B0\u1EDDi d\u1EA1y con t\xF4n tr\u1ECDng ng\u01B0\u1EDDi kh\xE1c v\xE0 nh\u1EADn l\u1ED7i khi c\u1EA7n.'), new T('THIEN_TUONG', 'T\u1EED T\u1EE9c', false, 'Khi x\xE9t cung T\u1EED T\u1EE9c, Thi\xEAn T\u01B0\u1EDBng g\u1EE3i xu h\u01B0\u1EDBng d\u1EC5 \u0111\xF2i con l\xE0m \u0111\xFAng ngay, n\xEAn cho ph\xE9p tr\u1EBB h\u1ECDc qua sai s\xF3t.'), new T('THIEN_TUONG', 'Ph\u1EE5 M\u1EABu', true, 'V\u1EDBi cung Ph\u1EE5 M\u1EABu, Thi\xEAn T\u01B0\u1EDBng g\u1EE3i ng\u01B0\u1EDDi tr\xE2n tr\u1ECDng c\xE1ch cha m\u1EB9 gi\u1EEF ch\u1EEF t\xEDn v\xE0 b\u1EA3o v\u1EC7 gia \u0111\xECnh.'), new T('THIEN_TUONG', 'Ph\u1EE5 M\u1EABu', false, 'V\u1EDBi cung Ph\u1EE5 M\u1EABu, Thi\xEAn T\u01B0\u1EDBng g\u1EE3i xu h\u01B0\u1EDBng c\xF3 th\u1EC3 ch\u1ECBu \xE1p l\u1EF1c l\xE0m g\u01B0\u01A1ng, n\xEAn n\xF3i th\u1EADt khi c\u1EA7n h\u1ED7 tr\u1EE3.'), new T('THIEN_LUONG', 'M\u1EC7nh', true, '\u1EDE cung M\u1EC7nh, Thi\xEAn L\u01B0\u01A1ng g\u1EE3i ng\u01B0\u1EDDi ch\xEDn ch\u1EAFn, gi\xE0u l\xF2ng tr\u1EAFc \u1EA9n v\xE0 th\xEDch gi\xFAp ng\u01B0\u1EDDi.'), new T('THIEN_LUONG', 'M\u1EC7nh', false, '\u1EDE cung M\u1EC7nh, Thi\xEAn L\u01B0\u01A1ng g\u1EE3i xu h\u01B0\u1EDBng d\u1EC5 khuy\xEAn b\u1EA3o qu\xE1 s\u1EDBm khi ng\u01B0\u1EDDi kh\xE1c ch\u1EC9 mu\u1ED1n \u0111\u01B0\u1EE3c nghe.'), new T('THIEN_LUONG', 'Phu Th\xEA', true, 'Trong cung Phu Th\xEA, Thi\xEAn L\u01B0\u01A1ng g\u1EE3i ng\u01B0\u1EDDi quan t\xE2m s\u1EE9c kh\u1ECFe, \u0111\u1EA1o l\xFD v\xE0 s\u1EF1 tr\u01B0\u1EDFng th\xE0nh c\u1EE7a c\u1EA3 hai.'), new T('THIEN_LUONG', 'Phu Th\xEA', false, 'Trong cung Phu Th\xEA, Thi\xEAn L\u01B0\u01A1ng g\u1EE3i xu h\u01B0\u1EDBng c\xF3 th\u1EC3 quy\u1EBFt thay v\xEC ngh\u0129 m\xECnh bi\u1EBFt \u0111i\u1EC1u t\u1ED1t h\u01A1n.'), new T('THIEN_LUONG', 'T\u1EED T\u1EE9c', true, 'Khi x\xE9t cung T\u1EED T\u1EE9c, Thi\xEAn L\u01B0\u01A1ng g\u1EE3i ng\u01B0\u1EDDi d\u1EA1y con bi\u1EBFt c\u1EA3m th\xF4ng v\xE0 c\xE2n nh\u1EAFc h\u1EADu qu\u1EA3 h\xE0nh \u0111\u1ED9ng.'), new T('THIEN_LUONG', 'T\u1EED T\u1EE9c', false, 'Khi x\xE9t cung T\u1EED T\u1EE9c, Thi\xEAn L\u01B0\u01A1ng g\u1EE3i xu h\u01B0\u1EDBng d\u1EC5 k\u1EF3 v\u1ECDng con s\u1ED1ng theo chu\u1EA9n c\u1EE7a m\xECnh, n\xEAn \u0111\u1EC3 tr\u1EBB kh\xE1m ph\xE1.'), new T('THIEN_LUONG', 'Ph\u1EE5 M\u1EABu', true, 'V\u1EDBi cung Ph\u1EE5 M\u1EABu, Thi\xEAn L\u01B0\u01A1ng g\u1EE3i ng\u01B0\u1EDDi qu\xFD kinh nghi\u1EC7m v\xE0 l\u1EDDi khuy\xEAn cha m\u1EB9 t\xEDch l\u0169y.'), new T('THIEN_LUONG', 'Ph\u1EE5 M\u1EABu', false, 'V\u1EDBi cung Ph\u1EE5 M\u1EABu, Thi\xEAn L\u01B0\u01A1ng g\u1EE3i xu h\u01B0\u1EDBng c\xF3 th\u1EC3 th\u1EA5y l\u1EDDi d\u1EB7n c\u0169 kh\xF4ng c\xF2n h\u1EE3p, n\xEAn gi\u1EA3i th\xEDch ho\xE0n c\u1EA3nh m\u1EDBi.'), new T('THAT_SAT', 'M\u1EC7nh', true, '\u1EDE cung M\u1EC7nh, Th\u1EA5t S\xE1t g\u1EE3i ng\u01B0\u1EDDi quy\u1EBFt \u0111o\xE1n, d\xE1m nh\u1EADn vi\u1EC7c kh\xF3 v\xE0 ch\u1ECBu \xE1p l\u1EF1c t\u1ED1t.'), new T('THAT_SAT', 'M\u1EC7nh', false, '\u1EDE cung M\u1EC7nh, Th\u1EA5t S\xE1t g\u1EE3i xu h\u01B0\u1EDBng d\u1EC5 h\xE0nh \u0111\u1ED9ng qu\xE1 nhanh khi ng\u01B0\u1EDDi kh\xE1c ch\u01B0a s\u1EB5n s\xE0ng.'), new T('THAT_SAT', 'Phu Th\xEA', true, 'Trong cung Phu Th\xEA, Th\u1EA5t S\xE1t g\u1EE3i ng\u01B0\u1EDDi mong b\u1EA1n \u0111\u1EDDi \u0111\u1ED9c l\u1EADp, r\xF5 m\u1EE5c ti\xEAu v\xE0 gi\u1EEF cam k\u1EBFt.'), new T('THAT_SAT', 'Phu Th\xEA', false, 'Trong cung Phu Th\xEA, Th\u1EA5t S\xE1t g\u1EE3i xu h\u01B0\u1EDBng c\xF3 th\u1EC3 \xE1p \u0111\u1EB7t t\u1ED1c \u0111\u1ED9 quy\u1EBFt \u0111\u1ECBnh, c\u1EA7n cho nhau th\u1EDDi gian c\xE2n nh\u1EAFc.'), new T('THAT_SAT', 'T\u1EED T\u1EE9c', true, 'Khi x\xE9t cung T\u1EED T\u1EE9c, Th\u1EA5t S\xE1t g\u1EE3i ng\u01B0\u1EDDi khuy\u1EBFn kh\xEDch con t\u1EF1 l\u1EADp v\xE0 v\u01B0\u1EE3t th\u1EED th\xE1ch v\u1EEBa s\u1EE9c.'), new T('THAT_SAT', 'T\u1EED T\u1EE9c', false, 'Khi x\xE9t cung T\u1EED T\u1EE9c, Th\u1EA5t S\xE1t g\u1EE3i xu h\u01B0\u1EDBng d\u1EC5 th\xFAc con qu\xE1 m\u1EA1nh, n\xEAn c\xF4ng nh\u1EADn c\u1EA3 l\xFAc con s\u1EE3.'), new T('THAT_SAT', 'Ph\u1EE5 M\u1EABu', true, 'V\u1EDBi cung Ph\u1EE5 M\u1EABu, Th\u1EA5t S\xE1t g\u1EE3i ng\u01B0\u1EDDi h\u1ECDc \u0111\u01B0\u1EE3c \xFD ch\xED v\xE0 tinh th\u1EA7n t\u1EF1 xoay x\u1EDF t\u1EEB cha m\u1EB9.'), new T('THAT_SAT', 'Ph\u1EE5 M\u1EABu', false, 'V\u1EDBi cung Ph\u1EE5 M\u1EABu, Th\u1EA5t S\xE1t g\u1EE3i xu h\u01B0\u1EDBng c\xF3 th\u1EC3 thi\u1EBFu nh\u1EEFng l\u1EDDi an \u1EE7i, n\xEAn n\xF3i r\xF5 nhu c\u1EA7u t\xECnh c\u1EA3m.'), new T('PHA_QUAN', 'M\u1EC7nh', true, '\u1EDE cung M\u1EC7nh, Ph\xE1 Qu\xE2n g\u1EE3i ng\u01B0\u1EDDi d\xE1m thay \u0111\u1ED5i c\xE1ch l\xE0m v\xE0 th\xEDch t\xECm h\u01B0\u1EDBng \u0111i m\u1EDBi.'), new T('PHA_QUAN', 'M\u1EC7nh', false, '\u1EDE cung M\u1EC7nh, Ph\xE1 Qu\xE2n g\u1EE3i xu h\u01B0\u1EDBng d\u1EC5 b\u1ECF d\u1EDF vi\u1EC7c khi c\u1EA3m gi\xE1c m\u1EDBi l\u1EA1 qua \u0111i.'), new T('PHA_QUAN', 'Phu Th\xEA', true, 'Trong cung Phu Th\xEA, Ph\xE1 Qu\xE2n g\u1EE3i ng\u01B0\u1EDDi mu\u1ED1n c\xF9ng b\u1EA1n \u0111\u1EDDi th\u1EED nghi\u1EC7m v\xE0 ph\xE1t tri\u1EC3n qua bi\u1EBFn \u0111\u1ED9ng.'), new T('PHA_QUAN', 'Phu Th\xEA', false, 'Trong cung Phu Th\xEA, Ph\xE1 Qu\xE2n g\u1EE3i xu h\u01B0\u1EDBng c\xF3 th\u1EC3 \u0111\xF2i thay \u0111\u1ED5i \u0111\u1ED9t ng\u1ED9t, n\xEAn b\xE0n ngu\u1ED3n l\u1EF1c v\xE0 ph\u01B0\u01A1ng \xE1n d\u1EF1 ph\xF2ng.'), new T('PHA_QUAN', 'T\u1EED T\u1EE9c', true, 'Khi x\xE9t cung T\u1EED T\u1EE9c, Ph\xE1 Qu\xE2n g\u1EE3i ng\u01B0\u1EDDi khuy\u1EBFn kh\xEDch con s\xE1ng t\u1EA1o v\xE0 t\xECm nhi\u1EC1u c\xE1ch gi\u1EA3i quy\u1EBFt.'), new T('PHA_QUAN', 'T\u1EED T\u1EE9c', false, 'Khi x\xE9t cung T\u1EED T\u1EE9c, Ph\xE1 Qu\xE2n g\u1EE3i xu h\u01B0\u1EDBng d\u1EC5 thay l\u1ECBch sinh ho\u1EA1t li\xEAn t\u1EE5c, n\xEAn gi\u1EEF n\u1EBFp \u1ED5n \u0111\u1ECBnh cho tr\u1EBB.'), new T('PHA_QUAN', 'Ph\u1EE5 M\u1EABu', true, 'V\u1EDBi cung Ph\u1EE5 M\u1EABu, Ph\xE1 Qu\xE2n g\u1EE3i ng\u01B0\u1EDDi nh\xECn th\u1EA5y kh\u1EA3 n\u0103ng th\xEDch nghi qua nh\u1EEFng b\u01B0\u1EDBc ngo\u1EB7t c\u1EE7a cha m\u1EB9.'), new T('PHA_QUAN', 'Ph\u1EE5 M\u1EABu', false, 'V\u1EDBi cung Ph\u1EE5 M\u1EABu, Ph\xE1 Qu\xE2n g\u1EE3i xu h\u01B0\u1EDBng c\xF3 th\u1EC3 kh\xF3 hi\u1EC3u quy\u1EBFt \u0111\u1ECBnh c\u0169 c\u1EE7a cha m\u1EB9, n\xEAn h\u1ECFi v\u1EC1 ho\xE0n c\u1EA3nh khi \u1EA5y.')]);
  var tmp = this;
  // Inline function 'kotlin.collections.associate' call
  var this_0 = this.il_1;
  var capacity = coerceAtLeast(mapCapacity(collectionSizeOrDefault(this_0, 10)), 16);
  // Inline function 'kotlin.collections.associateTo' call
  var destination = LinkedHashMap_init_$Create$_0(capacity);
  var tmp0_iterator = this_0.g();
  while (tmp0_iterator.h()) {
    var element = tmp0_iterator.i();
    // Inline function 'kotlin.collections.plusAssign' call
    // Inline function 'com.tuvi.core.CompatStarTexts.MAP.<anonymous>' call
    var pair = to(new Triple(getValue(CompatStarTexts_getInstance().hl_1, element.km_1), element.lm_1, element.mm_1), element.nm_1);
    destination.z2(pair.d7_1, pair.e7_1);
  }
  tmp.jl_1 = destination;
}
protoOf(CompatStarTexts).kl = function (starName, palace, bright) {
  // Inline function 'kotlin.text.orEmpty' call
  var tmp0_elvis_lhs = this.jl_1.l1(new Triple(starName, palace, bright));
  return tmp0_elvis_lhs == null ? '' : tmp0_elvis_lhs;
};
var CompatStarTexts_instance;
function CompatStarTexts_getInstance() {
  if (CompatStarTexts_instance == null)
    new CompatStarTexts();
  return CompatStarTexts_instance;
}
function K(mode, crit, v) {
  this.om_1 = mode;
  this.pm_1 = crit;
  this.qm_1 = v;
}
protoOf(K).toString = function () {
  return 'K(mode=' + this.om_1 + ', crit=' + this.pm_1 + ', v=' + this.qm_1.toString() + ')';
};
protoOf(K).hashCode = function () {
  var result = getStringHashCode(this.om_1);
  result = imul_0(result, 31) + getStringHashCode(this.pm_1) | 0;
  result = imul_0(result, 31) + this.qm_1.hashCode() | 0;
  return result;
};
protoOf(K).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof K))
    return false;
  var tmp0_other_with_cast = other instanceof K ? other : THROW_CCE();
  if (!(this.om_1 === tmp0_other_with_cast.om_1))
    return false;
  if (!(this.pm_1 === tmp0_other_with_cast.pm_1))
    return false;
  if (!this.qm_1.equals(tmp0_other_with_cast.qm_1))
    return false;
  return true;
};
function T$_anonymous_$doi_fqqgzb($this_buildMap, c, tot, binh, xau) {
  $this_buildMap.z2(new K('DOI', c, Verdict_TOT_getInstance()), tot);
  $this_buildMap.z2(new K('DOI', c, Verdict_BINH_getInstance()), binh);
  $this_buildMap.z2(new K('DOI', c, Verdict_XAU_getInstance()), xau);
}
function T$_anonymous_$cmc_fqqg6q($this_buildMap, c, tot, binh, xau) {
  $this_buildMap.z2(new K('CHAMECON', c, Verdict_TOT_getInstance()), tot);
  $this_buildMap.z2(new K('CHAMECON', c, Verdict_BINH_getInstance()), binh);
  $this_buildMap.z2(new K('CHAMECON', c, Verdict_XAU_getInstance()), xau);
}
function CompatTexts() {
  CompatTexts_instance = this;
  var tmp = this;
  // Inline function 'kotlin.collections.buildMap' call
  // Inline function 'kotlin.contracts.contract' call
  // Inline function 'kotlin.collections.buildMapInternal' call
  // Inline function 'kotlin.apply' call
  var this_0 = LinkedHashMap_init_$Create$();
  // Inline function 'kotlin.contracts.contract' call
  // Inline function 'com.tuvi.core.CompatTexts.T.<anonymous>' call
  T$_anonymous_$doi_fqqgzb(this_0, 'Ng\u0169 h\xE0nh b\u1EA3n m\u1EC7nh', 'M\u1EC7nh n\u1EA1p \xE2m theo n\u0103m sinh \u0111\u01B0\u1EE3c xem l\xE0 "kh\xED ch\u1EA5t g\u1ED1c" c\u1EE7a m\u1ED7i ng\u01B0\u1EDDi, n\xEAn \u0111\xE2y l\xE0 m\u1EB7t ng\u01B0\u1EDDi x\u01B0a x\xE9t \u0111\u1EA7u ti\xEAn khi so tu\u1ED5i. Hai m\u1EC7nh t\u01B0\u01A1ng sinh ngh\u0129a l\xE0 m\u1ED9t ng\u01B0\u1EDDi nh\u01B0 ngu\u1ED3n nu\xF4i, ng\u01B0\u1EDDi kia \u0111\u01B0\u1EE3c n\xE2ng l\xEAn: trong \u0111\u1EDDi s\u1ED1ng th\u01B0\u1EDDng th\u1EA5y m\u1ED9t b\xEAn hay \u0111\u1ED9ng vi\xEAn, lo toan, b\xEAn kia nh\u1EDD th\u1EBF m\xE0 v\u1EEFng v\xE0ng, t\u1EF1 tin h\u01A1n. \u0110i\u1EC3m thu\u1EADn n\xE0y ph\xE1t huy t\u1ED1t nh\u1EA5t khi ng\u01B0\u1EDDi \u0111\u01B0\u1EE3c n\xE2ng \u0111\u1EE1 c\u0169ng bi\u1EBFt ghi nh\u1EADn v\xE0 \u0111\xE1p l\u1EA1i, \u0111\u1EC3 s\u1EF1 cho \u0111i kh\xF4ng th\xE0nh m\u1ED9t chi\u1EC1u.', 'Hai m\u1EC7nh c\xF9ng h\xE0nh l\xE0 th\u1EBF b\xECnh h\xF2a: hai ng\u01B0\u1EDDi c\xF3 nhi\u1EC1u n\xE9t gi\u1ED1ng nhau trong c\xE1ch s\u1ED1ng v\xE0 c\xE1ch ph\u1EA3n \u1EE9ng. Gi\u1ED1ng nhau gi\xFAp d\u1EC5 hi\u1EC3u nhau, nh\u01B0ng c\u0169ng d\u1EC5 c\xF9ng n\xF3ng ho\u1EB7c c\xF9ng ng\u1EA1i \u1EDF m\u1ED9t chuy\u1EC7n. N\xEAn ch\u1EE7 \u0111\u1ED9ng chia vai r\xF5: vi\u1EC7c n\xE0o ai gi\u1ECFi h\u01A1n th\xEC ng\u01B0\u1EDDi \u0111\xF3 d\u1EABn, ng\u01B0\u1EDDi kia h\u1ED7 tr\u1EE3.', 'Hai m\u1EC7nh t\u01B0\u01A1ng kh\u1EAFc ngh\u0129a l\xE0 c\xE1ch ngh\u0129, c\xE1ch l\xE0m c\u1EE7a hai ng\u01B0\u1EDDi \u0111i theo hai h\u01B0\u1EDBng kh\xE1c nhau; ng\u01B0\u1EDDi x\u01B0a v\xED nh\u01B0 n\u01B0\u1EDBc v\u1EDBi l\u1EEDa, c\u1EA7n c\xF3 v\u1EADt \u1EDF gi\u1EEFa \u0111\u1EC3 dung h\xF2a. Trong \u0111\u1EDDi s\u1ED1ng, \u0111i\u1EC1u n\xE0y hay l\u1ED9 ra khi b\xE0n chuy\u1EC7n ti\u1EC1n b\u1EA1c, nh\xE0 c\u1EEDa ho\u1EB7c c\xE1ch d\u1EA1y con. Kh\xE1c nhau kh\xF4ng c\xF3 ngh\u0129a l\xE0 kh\xF4ng h\u1EE3p: r\u1EA5t nhi\u1EC1u \u0111\xF4i kh\u1EAFc m\u1EC7nh v\u1EABn s\u1ED1ng b\u1EC1n nh\u1EDD bi\u1EBFt nh\u01B0\u1EDDng, v\xE0 h\xE0nh trung gian (h\xE0nh n\u1ED1i hai m\u1EC7nh) c\xF3 th\u1EC3 d\xF9ng trong m\xE0u s\u1EAFc, \u0111\u1ED3 v\u1EADt trong nh\xE0 nh\u01B0 m\u1ED9t c\xE1ch nh\u1EAFc nhau gi\u1EEF h\xF2a kh\xED.');
  T$_anonymous_$doi_fqqgzb(this_0, 'Thi\xEAn can', 'Thi\xEAn can n\u0103m sinh th\u1EC3 hi\u1EC7n c\xE1ch suy ngh\u0129 v\xE0 nh\xECn nh\u1EADn v\u1EA5n \u0111\u1EC1. Hai can thu\u1ED9c c\u1EB7p ng\u0169 h\u1EE3p (Gi\xE1p\u2013K\u1EF7, \u1EA4t\u2013Canh, B\xEDnh\u2013T\xE2n, \u0110inh\u2013Nh\xE2m, M\u1EADu\u2013Qu\xFD) \u0111\u01B0\u1EE3c xem l\xE0 "h\u1EE3p \xFD": khi b\xE0n vi\u1EC7c l\u1EDBn nh\u01B0 mua nh\xE0, \u0111\u1ED5i vi\u1EC7c, hai ng\u01B0\u1EDDi d\u1EC5 \u0111i t\u1EDBi c\xF9ng m\u1ED9t k\u1EBFt lu\u1EADn. H\xE3y t\u1EADn d\u1EE5ng \u0111i\u1EC3m n\xE0y b\u1EB1ng c\xE1ch c\xF9ng l\u1EADp k\u1EBF ho\u1EA1ch d\xE0i h\u1EA1n, v\xEC \u0111\xE2y l\xE0 m\u1EB7t hai b\u1EA1n ph\u1ED1i h\u1EE3p t\u1EF1 nhi\xEAn nh\u1EA5t.', 'Hai can kh\xF4ng thu\u1ED9c c\u1EB7p h\u1EE3p c\u0169ng kh\xF4ng kh\u1EAFc nhau: c\xE1ch ngh\u0129 c\u1EE7a hai ng\u01B0\u1EDDi \u0111\u1ED9c l\u1EADp, kh\xF4ng ai \xE1t ai. Khi b\xE0n vi\u1EC7c, m\u1ED7i ng\u01B0\u1EDDi th\u01B0\u1EDDng c\xF3 m\u1ED9t g\xF3c nh\xECn ri\xEAng v\xE0 c\u1EA3 hai \u0111\u1EC1u c\xF3 l\xFD. Th\xF3i quen t\u1ED1t l\xE0 \u0111\u1EC3 t\u1EEBng ng\u01B0\u1EDDi n\xF3i h\u1EBFt \xFD tr\u01B0\u1EDBc khi c\xF9ng ch\u1ECDn, v\xE0 ghi l\u1EA1i \u0111i\u1EC1u \u0111\xE3 th\u1ED1ng nh\u1EA5t.', 'Hai can kh\u1EAFc nhau l\u1EA1i c\xF9ng t\xEDnh \xE2m d\u01B0\u01A1ng l\xE0 th\u1EBF "c\u1EE9ng g\u1EB7p c\u1EE9ng": khi tranh lu\u1EADn, c\u1EA3 hai \u0111\u1EC1u mu\u1ED1n gi\u1EEF \xFD m\xECnh. \u0110i\u1EC1u n\xE0y th\u01B0\u1EDDng l\u1ED9 ra \u1EDF nh\u1EEFng quy\u1EBFt \u0111\u1ECBnh l\u1EDBn h\u01A1n l\xE0 chuy\u1EC7n h\u1EB1ng ng\xE0y. C\xE1ch dung h\xF2a l\xE0 chia r\xF5 l\u0129nh v\u1EF1c ai quy\u1EBFt (v\xED d\u1EE5 m\u1ED9t ng\u01B0\u1EDDi lo t\xE0i ch\xEDnh, m\u1ED9t ng\u01B0\u1EDDi lo nh\xE0 c\u1EEDa) v\xE0 kh\xF4ng quy\u1EBFt vi\u1EC7c l\u1EDBn l\xFAc \u0111ang c\u0103ng th\u1EB3ng.');
  T$_anonymous_$doi_fqqgzb(this_0, '\u0110\u1ECBa chi', 'Con gi\xE1p n\u0103m sinh n\xF3i v\u1EC1 t\xEDnh kh\xED v\xE0 nh\u1ECBp s\u1ED1ng th\u01B0\u1EDDng ng\xE0y. Hai chi tam h\u1EE3p ho\u1EB7c l\u1EE5c h\u1EE3p \u0111\u01B0\u1EE3c xem l\xE0 c\xF9ng nh\u1ECBp: th\xF3i quen \u0103n ng\u1EE7, c\xE1ch vui ch\u01A1i, c\xE1ch x\u1EED l\xFD chuy\u1EC7n v\u1EB7t d\u1EC5 kh\u1EDBp nhau, \u1EDF c\u1EA1nh nhau th\u1EA5y tho\u1EA3i m\xE1i. \u0110\xE2y l\xE0 n\u1EC1n t\u1ED1t cho \u0111\u1EDDi s\u1ED1ng chung; ch\u1EC9 c\u1EA7n gi\u1EEF cho nhau nh\u1EEFng kho\u1EA3ng ri\xEAng nh\u1ECF l\xE0 \u0111\u1EE7.', 'Hai chi kh\xF4ng h\u1EE3p, kh\xF4ng xung, kh\xF4ng h\u1EA1i: nh\u1ECBp s\u1ED1ng c\u1EE7a hai ng\u01B0\u1EDDi kh\xE1c nhau v\u1EEBa ph\u1EA3i. Ban \u0111\u1EA7u c\xF3 th\u1EC3 c\u1EA7n th\u1EDDi gian l\xE0m quen th\xF3i quen c\u1EE7a nhau (gi\u1EDD gi\u1EA5c, c\xE1ch ngh\u1EC9 ng\u01A1i). Th\u1ECFa thu\u1EADn s\u1EDBm v\xE0i n\u1EBFp chung trong nh\xE0 s\u1EBD gi\xFAp m\u1ECDi th\u1EE9 tr\u01A1n tru.', 'Hai chi l\u1EE5c xung ho\u1EB7c l\u1EE5c h\u1EA1i cho th\u1EA5y nh\u1ECBp s\u1ED1ng, t\xEDnh kh\xED hai ng\u01B0\u1EDDi kh\xE1c nhau r\xF5: m\u1ED9t ng\u01B0\u1EDDi nhanh, m\u1ED9t ng\u01B0\u1EDDi ch\u1EADm; m\u1ED9t ng\u01B0\u1EDDi th\xEDch ra ngo\xE0i, m\u1ED9t ng\u01B0\u1EDDi th\xEDch \u1EDF nh\xE0. Va ch\u1EA1m th\u01B0\u1EDDng \u0111\u1EBFn t\u1EEB chuy\u1EC7n nh\u1ECF h\u1EB1ng ng\xE0y ch\u1EE9 kh\xF4ng ph\u1EA3i chuy\u1EC7n l\u1EDBn. T\xF4n tr\u1ECDng nh\u1ECBp ri\xEAng c\u1EE7a nhau v\xE0 gi\u1EEF m\u1ED9t kho\u1EA3ng th\u1EDDi gian chung c\u1ED1 \u0111\u1ECBnh m\u1ED7i tu\u1EA7n l\xE0 c\xE1ch d\xE2n gian v\u1EABn khuy\xEAn \u0111\u1EC3 "xung" th\xE0nh "b\xF9".');
  T$_anonymous_$doi_fqqgzb(this_0, 'Cung phi B\xE1t Tr\u1EA1ch', 'Cung phi (theo n\u0103m sinh v\xE0 gi\u1EDBi t\xEDnh) chia ng\u01B0\u1EDDi ra \u0110\xF4ng t\u1EE9 m\u1EC7nh v\xE0 T\xE2y t\u1EE9 m\u1EC7nh, d\xF9ng \u0111\u1EC3 ch\u1ECDn h\u01B0\u1EDBng nh\xE0, h\u01B0\u1EDBng c\u1EEDa, h\u01B0\u1EDBng gi\u01B0\u1EDDng. Hai b\u1EA1n c\xF9ng nh\xF3m n\xEAn c\xE1c h\u01B0\u1EDBng t\u1ED1t g\u1EA7n nh\u01B0 tr\xF9ng nhau: khi mua nh\xE0, k\xEA gi\u01B0\u1EDDng, \u0111\u1EB7t b\xE0n th\u1EDD, ch\u1ECDn \u0111\u01B0\u1EE3c h\u01B0\u1EDBng h\u1EE3p c\u1EA3 hai r\u1EA5t d\u1EC5. \u0110\xE2y l\xE0 thu\u1EADn l\u1EE3i th\u1EF1c t\u1EBF khi hai b\u1EA1n t\xEDnh chuy\u1EC7n an c\u01B0.', 'Cung phi hai b\u1EA1n \u1EDF th\u1EBF trung h\xF2a: m\u1ED9t v\xE0i h\u01B0\u1EDBng h\u1EE3p c\u1EA3 hai, m\u1ED9t v\xE0i h\u01B0\u1EDBng ch\u1EC9 h\u1EE3p m\u1ED9t ng\u01B0\u1EDDi. Khi ch\u1ECDn nh\xE0 n\xEAn \u01B0u ti\xEAn c\xE1c h\u01B0\u1EDBng chung; ph\u1EA7n c\xF2n l\u1EA1i (h\u01B0\u1EDBng gi\u01B0\u1EDDng, b\xE0n l\xE0m vi\u1EC7c) m\u1ED7i ng\u01B0\u1EDDi ch\u1ECDn theo cung c\u1EE7a m\xECnh.', 'Hai b\u1EA1n kh\xE1c nh\xF3m \u0110\xF4ng/T\xE2y t\u1EE9 m\u1EC7nh n\xEAn h\u01B0\u1EDBng t\u1ED1t c\u1EE7a ng\u01B0\u1EDDi n\xE0y th\u01B0\u1EDDng kh\xF4ng tr\xF9ng v\u1EDBi ng\u01B0\u1EDDi kia. \u0110\xE2y l\xE0 chuy\u1EC7n r\u1EA5t ph\u1ED5 bi\u1EBFn v\xE0 ch\u1EC9 \u1EA3nh h\u01B0\u1EDFng vi\u1EC7c ch\u1ECDn h\u01B0\u1EDBng nh\xE0, kh\xF4ng n\xF3i g\xEC v\u1EC1 t\xECnh c\u1EA3m. Theo B\xE1t Tr\u1EA1ch, th\u01B0\u1EDDng ch\u1ECDn h\u01B0\u1EDBng nh\xE0, c\u1EEDa ch\xEDnh theo ng\u01B0\u1EDDi ch\u1EE7 nh\xE0; ng\u01B0\u1EDDi c\xF2n l\u1EA1i ch\u1ECDn h\u01B0\u1EDBng gi\u01B0\u1EDDng, b\xE0n l\xE0m vi\u1EC7c h\u1EE3p m\xECnh \u0111\u1EC3 c\xE2n b\u1EB1ng.');
  T$_anonymous_$doi_fqqgzb(this_0, 'Chi ng\xE0y sinh', 'Trong B\xE1t T\u1EF1, chi c\u1EE7a ng\xE0y sinh n\u1EB1m \u1EDF "cung ph\u1ED1i", t\u1EE9c ch\u1ED7 d\xE0nh cho ng\u01B0\u1EDDi b\u1EA1n \u0111\u1EDDi. Hai chi ng\xE0y h\u1EE3p nhau cho th\u1EA5y s\u1EF1 g\u1EA7n g\u0169i, \u0111\u1ED3ng c\u1EA3m khi chung s\u1ED1ng: kh\xF4ng c\u1EA7n n\xF3i nhi\u1EC1u v\u1EABn hi\u1EC3u \xFD, d\u1EC5 l\xE0m l\xE0nh sau khi gi\u1EADn. \u0110\xE2y l\xE0 m\u1ED9t trong nh\u1EEFng d\u1EA5u hi\u1EC7u thu\u1EADn qu\xFD nh\u1EA5t c\u1EE7a gh\xE9p \u0111\xF4i; h\xE3y gi\u1EEF n\xF3 b\u1EB1ng th\xF3i quen h\u1ECFi han nhau m\u1ED7i ng\xE0y.', 'Chi ng\xE0y hai b\u1EA1n \u1EDF th\u1EBF b\xECnh h\xF2a: s\u1EF1 g\u1EA7n g\u0169i \u0111\u01B0\u1EE3c x\xE2y d\u1EA7n qua th\u1EDDi gian chung s\u1ED1ng ch\u1EE9 kh\xF4ng \u0111\u1EBFn ngay. Nh\u1EEFng vi\u1EC7c nh\u1ECF l\xE0m c\xF9ng nhau (n\u1EA5u \u0103n, \u0111i d\u1EA1o, tr\xF2 chuy\u1EC7n tr\u01B0\u1EDBc khi ng\u1EE7) l\xE0 c\xE1ch nhanh nh\u1EA5t \u0111\u1EC3 "cung ph\u1ED1i" \u1EA5m l\xEAn.', 'Chi ng\xE0y xung ho\u1EB7c h\u1EA1i cho th\u1EA5y c\xE1ch b\xE0y t\u1ECF t\xECnh c\u1EA3m c\u1EE7a hai ng\u01B0\u1EDDi kh\xE1c nhau: ng\u01B0\u1EDDi mu\u1ED1n n\xF3i ra, ng\u01B0\u1EDDi mu\u1ED1n gi\u1EEF trong l\xF2ng. V\xEC th\u1EBF d\u1EC5 c\xF3 hi\u1EC3u l\u1EA7m nh\u1ECF d\xF9 c\u1EA3 hai \u0111\u1EC1u th\u01B0\u01A1ng nhau. N\xF3i r\xF5 \u0111i\u1EC1u m\xECnh c\u1EA7n thay v\xEC \u0111\u1EC3 ng\u01B0\u1EDDi kia t\u1EF1 \u0111o\xE1n, v\xE0 \u0111\u1EEBng \u0111\u1EC3 qua \u0111\xEAm nh\u1EEFng chuy\u1EC7n ch\u01B0a vui.');
  T$_anonymous_$doi_fqqgzb(this_0, 'Nh\u1EADt ch\u1EE7', 'Can ng\xE0y sinh (nh\u1EADt ch\u1EE7) \u0111\u1EA1i di\u1EC7n cho ch\xEDnh b\u1EA3n th\xE2n m\u1ED7i ng\u01B0\u1EDDi trong B\xE1t T\u1EF1. Hai nh\u1EADt ch\u1EE7 h\u1EE3p ho\u1EB7c t\u01B0\u01A1ng sinh ngh\u0129a l\xE0 con ng\u01B0\u1EDDi b\xEAn trong c\u1EE7a hai b\u1EA1n b\u1ED5 tr\u1EE3 nhau: m\u1ED9t ng\u01B0\u1EDDi gi\xFAp ng\u01B0\u1EDDi kia b\xECnh t\xE2m, t\u1EF1 tin h\u01A1n. Khi m\u1ED9t b\xEAn g\u1EB7p kh\xF3, b\xEAn kia th\u01B0\u1EDDng l\xE0 ng\u01B0\u1EDDi hi\u1EC3u v\xE0 \u0111\u1EE1 \u0111\u01B0\u1EE3c nhi\u1EC1u nh\u1EA5t.', 'Hai nh\u1EADt ch\u1EE7 b\xECnh h\xF2a (c\xF9ng h\xE0nh, ho\u1EB7c kh\u1EAFc nh\u1EB9 do kh\xE1c \xE2m d\u01B0\u01A1ng): hai c\xE1 t\xEDnh \u0111\u1EE9ng ngang nhau, kh\xF4ng ai l\u1EA5n ai. \u0110i\u1EC1u n\xE0y t\u1ED1t cho s\u1EF1 t\xF4n tr\u1ECDng l\u1EABn nhau; ch\u1EC9 c\u1EA7n nh\u1EDB th\u1EC9nh tho\u1EA3ng m\u1ED9t ng\u01B0\u1EDDi ch\u1EE7 \u0111\u1ED9ng nh\u01B0\u1EDDng \u0111\u1EC3 m\u1ECDi vi\u1EC7c kh\xF4ng b\u1ECB ch\u1EEFng l\u1EA1i.', 'Hai nh\u1EADt ch\u1EE7 kh\u1EAFc nhau c\xF9ng \xE2m d\u01B0\u01A1ng l\xE0 hai c\xE1 t\xEDnh m\u1EA1nh, m\u1ED7i ng\u01B0\u1EDDi c\xF3 c\xE1ch l\xE0m ri\xEAng v\xE0 \u0111\u1EC1u tin c\xE1ch m\xECnh \u0111\xFAng. \u0110i\u1EC3m n\xE0y n\u1EBFu kh\xE9o d\xF9ng l\u1EA1i l\xE0 s\u1EE9c m\u1EA1nh: hai ng\u01B0\u1EDDi gi\u1ECFi \u1EDF hai vi\u1EC7c kh\xE1c nhau. H\xE3y chia r\xF5 vi\u1EC7c ai lo, ai quy\u1EBFt, v\xE0 khen nhau khi ng\u01B0\u1EDDi kia l\xE0m t\u1ED1t ph\u1EA7n vi\u1EC7c c\u1EE7a m\xECnh.');
  T$_anonymous_$doi_fqqgzb(this_0, 'Th\xE1ng sinh', 'Th\xE1ng sinh \xE2m l\u1ECBch (chi th\xE1ng) ph\u1EA3n \xE1nh nh\u1ECBp sinh ho\u1EA1t v\xE0 th\xF3i quen h\xECnh th\xE0nh t\u1EEB gia \u0111\xECnh g\u1ED1c. Hai th\xE1ng h\u1EE3p nhau n\xEAn n\u1EBFp \u0103n \u1EDF, c\xE1ch \u0111\u1ED1i nh\xE2n x\u1EED th\u1EBF trong h\u1ECD h\xE0ng d\u1EC5 kh\u1EDBp; khi v\u1EC1 nh\xE0 nhau, hai b\u1EA1n d\u1EC5 h\xF2a nh\u1EADp.', 'Th\xE1ng sinh hai b\u1EA1n b\xECnh h\xF2a: m\u1ED7i ng\u01B0\u1EDDi mang theo n\u1EBFp nh\xE0 ri\xEAng, kh\xF4ng tr\xE1i nhau nh\u01B0ng c\u1EA7n th\u1EDDi gian l\xE0m quen. Th\u1ED1ng nh\u1EA5t s\u1EDBm nh\u1EEFng vi\u1EC7c chung nh\u01B0 th\u0103m hai b\xEAn n\u1ED9i ngo\u1EA1i, l\u1EC5 T\u1EBFt, gi\u1ED7 ch\u1EA1p s\u1EBD tr\xE1nh \u0111\u01B0\u1EE3c nhi\u1EC1u b\u0103n kho\u0103n.', 'Th\xE1ng sinh xung nhau cho th\u1EA5y n\u1EBFp s\u1ED1ng t\u1EEB hai gia \u0111\xECnh g\u1ED1c kh\xE1c nhau kh\xE1 r\xF5. Chuy\u1EC7n n\xE0y hay l\u1ED9 ra v\xE0o d\u1ECBp l\u1EC5 T\u1EBFt, gi\u1ED7 ch\u1EA1p ho\u1EB7c khi v\u1EC1 ra m\u1EAFt. N\xEAn b\xE0n tr\u01B0\u1EDBc l\u1ECBch sinh ho\u1EA1t chung v\xE0 t\xF4n tr\u1ECDng phong t\u1EE5c hai b\xEAn nh\u01B0 nhau.');
  T$_anonymous_$doi_fqqgzb(this_0, 'Ng\u0169 h\xE0nh b\u1ED5 tr\u1EE3', 'M\u1ED7i l\xE1 s\u1ED1 B\xE1t T\u1EF1 c\xF3 h\xE0nh m\u1EA1nh, h\xE0nh y\u1EBFu. \u1EDE \u0111\xE2y h\xE0nh m\xE0 m\u1ED9t ng\u01B0\u1EDDi thi\u1EBFu l\u1EA1i l\xE0 h\xE0nh ng\u01B0\u1EDDi kia c\xF3 nhi\u1EC1u (c\xF3 khi c\u1EA3 hai chi\u1EC1u), n\xEAn hai b\u1EA1n b\xF9 \u0111\u1EAFp cho nhau: ng\u01B0\u1EDDi x\u01B0a xem \u0111\xE2y l\xE0 d\u1EA5u hi\u1EC7u "sinh ra \u0111\u1EC3 \u0111i c\xF9ng nhau". Trong \u0111\u1EDDi s\u1ED1ng, \u0111i\u1EC1u n\xE0y th\u01B0\u1EDDng th\u1EC3 hi\u1EC7n \u1EDF ch\u1ED7 m\u1ED9t ng\u01B0\u1EDDi l\xE0m t\u1ED1t vi\u1EC7c ng\u01B0\u1EDDi kia ng\u1EA1i, n\xEAn chia vi\u1EC7c theo th\u1EBF m\u1EA1nh s\u1EBD r\u1EA5t nh\u1EB9 nh\xE0ng.', 'Hai b\u1EA1n ch\u01B0a b\xF9 h\xE0nh cho nhau nhi\u1EC1u, nh\u01B0ng c\u0169ng kh\xF4ng l\xE0m l\u1EC7ch th\xEAm h\xE0nh y\u1EBFu c\u1EE7a nhau. M\u1ED7i ng\u01B0\u1EDDi t\u1EF1 c\xE2n b\u1EB1ng h\xE0nh c\u1EE7a m\xECnh (m\xE0u s\u1EAFc, ngh\u1EC1 nghi\u1EC7p, th\xF3i quen) l\xE0 \u0111\u1EE7; khi chia vi\u1EC7c nh\xE0 v\u1EABn n\xEAn d\u1EF1a v\xE0o th\u1EBF m\u1EA1nh th\u1EF1c t\u1EBF c\u1EE7a t\u1EEBng ng\u01B0\u1EDDi.', 'Hai b\u1EA1n c\xF9ng y\u1EBFu m\u1ED9t s\u1ED1 h\xE0nh n\xEAn c\u1EA7n ch\u1EE7 \u0111\u1ED9ng b\u1ED5 sung t\u1EEB b\xEAn ngo\xE0i (m\xE0u s\u1EAFc, c\xE1ch b\xE0y tr\xED nh\xE0, b\u1EA1n b\xE8, s\u1EDF th\xEDch). Vi\u1EC7c kh\xF3 hai ng\u01B0\u1EDDi c\xF9ng ng\u1EA1i n\xEAn chia phi\xEAn ho\u1EB7c nh\u1EDD ng\u01B0\u1EDDi th\xE2n h\u1ED7 tr\u1EE3.');
  T$_anonymous_$doi_fqqgzb(this_0, 'Phu Th\xEA', 'Cung Phu Th\xEA tr\xEAn l\xE1 s\u1ED1 t\u1EED vi m\xF4 t\u1EA3 m\u1EABu ng\u01B0\u1EDDi b\u1EA1n \u0111\u1EDDi m\xE0 m\u1ED7i ng\u01B0\u1EDDi h\u01B0\u1EDBng t\u1EDBi; \u0111\u1EB7t c\u1EA1nh cung M\u1EC7nh (t\xEDnh c\xE1ch th\u1EADt) c\u1EE7a ng\u01B0\u1EDDi kia s\u1EBD bi\u1EBFt ng\u01B0\u1EDDi \u1EA5y c\xF3 gi\u1ED1ng h\xECnh m\u1EABu kh\xF4ng. \u1EDE chi\u1EC1u n\xE0y ch\xEDnh tinh hai cung tr\xF9ng nhau ho\u1EB7c ng\u0169 h\xE0nh t\u01B0\u01A1ng sinh/t\u01B0\u01A1ng h\xF2a: ng\u01B0\u1EDDi kia c\xF3 nhi\u1EC1u n\xE9t \u0111\xFAng v\u1EDBi \u0111i\u1EC1u b\u1EA1n mong. C\u1EA3m gi\xE1c "\u0111\xFAng ng\u01B0\u1EDDi" l\xE0 n\u1EC1n r\u1EA5t t\u1ED1t, nh\u01B0ng v\u1EABn c\u1EA7n th\u1EDDi gian \u0111\u1EC3 hi\u1EC3u nh\u1EEFng n\xE9t kh\xF4ng n\u1EB1m trong h\xECnh m\u1EABu.', '\u1EDE chi\u1EC1u n\xE0y m\u1ED9t trong hai cung kh\xF4ng c\xF3 ch\xEDnh tinh (v\xF4 ch\xEDnh di\u1EC7u) n\xEAn ch\u01B0a so \u0111\u01B0\u1EE3c h\xECnh m\u1EABu b\u1EA1n \u0111\u1EDDi v\u1EDBi t\xEDnh c\xE1ch th\u1EADt m\u1ED9t c\xE1ch r\xF5 r\xE0ng. Cung v\xF4 ch\xEDnh di\u1EC7u th\u01B0\u1EDDng m\u01B0\u1EE3n sao cung \u0111\u1ED1i di\u1EC7n, n\xEAn ph\u1EA7n so s\xE1nh t\u1EEBng c\u1EB7p cung b\xEAn d\u01B0\u1EDBi v\u1EABn cho th\u1EA5y v\xE0i n\xE9t \u0111\u1EC3 tham kh\u1EA3o. H\xE3y n\xF3i r\xF5 v\u1EDBi nhau m\xECnh mong g\xEC \u1EDF m\u1ED9t ng\u01B0\u1EDDi b\u1EA1n \u0111\u1EDDi.', '\u1EDE chi\u1EC1u n\xE0y ng\u0169 h\xE0nh ch\xEDnh tinh hai cung kh\u1EAFc nhau: \u0111i\u1EC1u b\u1EA1n h\xECnh dung v\u1EC1 b\u1EA1n \u0111\u1EDDi v\xE0 t\xEDnh c\xE1ch th\u1EADt c\u1EE7a ng\u01B0\u1EDDi kia l\u1EC7ch nhau \u1EDF v\xE0i \u0111i\u1EC3m. L\u1EC7ch kh\xF4ng c\xF3 ngh\u0129a l\xE0 sai ng\u01B0\u1EDDi; nhi\u1EC1u c\u1EB7p th\u1EA5y ch\xEDnh nh\u1EEFng \u0111i\u1EC3m "kh\xF4ng nh\u01B0 m\xECnh ngh\u0129" l\u1EA1i gi\xFAp m\xECnh tr\u01B0\u1EDFng th\xE0nh. Quan tr\u1ECDng l\xE0 \u0111\u1EEBng so ng\u01B0\u1EDDi th\u1EADt v\u1EDBi h\xECnh m\u1EABu trong \u0111\u1EA7u, m\xE0 n\xF3i r\xF5 mong mu\u1ED1n \u0111\u1EC3 ng\u01B0\u1EDDi kia hi\u1EC3u.');
  T$_anonymous_$doi_fqqgzb(this_0, 'Duy\xEAn v\u1EE3 ch\u1ED3ng', 'M\u1EB7t n\xE0y x\xE9t c\xE1c sao t\xECnh duy\xEAn trong cung Phu Th\xEA (H\u1ED3ng Loan, Thi\xEAn H\u1EF7, \u0110\xE0o Hoa, H\xF3a L\u1ED9c, H\xF3a Khoa\u2026) so v\u1EDBi c\xE1c sao c\u1EA7n l\u01B0u t\xE2m. Sao thu\u1EADn chi\u1EBFm \u01B0u th\u1EBF: \u0111\u01B0\u1EDDng t\xECnh c\u1EA3m hanh th\xF4ng, d\u1EC5 c\xF3 h\u1EF7 s\u1EF1, hai ng\u01B0\u1EDDi d\u1EC5 b\xE0y t\u1ECF y\xEAu th\u01B0\u01A1ng. H\xE3y gi\u1EEF s\u1EF1 l\xE3ng m\u1EA1n qua nh\u1EEFng d\u1ECBp nh\u1ECF \u0111\u1EC3 duy\xEAn lu\xF4n \u0111\u01B0\u1EE3c vun.', 'Sao thu\u1EADn v\xE0 sao c\u1EA7n l\u01B0u t\xE2m trong cung Phu Th\xEA c\xE2n b\u1EB1ng: t\xECnh c\u1EA3m b\xECnh \u1ED5n, \xEDt s\xF3ng gi\xF3 l\u1EDBn nh\u01B0ng c\u0169ng c\u1EA7n ch\u0103m ch\xFAt. D\xE0nh th\u1EDDi gian ri\xEAng cho nhau v\xE0 tr\xF2 chuy\u1EC7n th\u1EB3ng th\u1EAFn khi c\xF3 \u0111i\u1EC1u ch\u01B0a vui l\xE0 \u0111\u1EE7 \u0111\u1EC3 gi\u1EEF \u1EA5m.', 'Cung Phu Th\xEA c\xF3 nhi\u1EC1u sao c\u1EA7n l\u01B0u t\xE2m h\u01A1n sao thu\u1EADn: \u0111\u01B0\u1EDDng t\xECnh c\u1EA3m c\u1EA7n ki\xEAn nh\u1EABn, giai \u0111o\u1EA1n \u0111\u1EA7u c\xF3 th\u1EC3 nhi\u1EC1u th\u1EED th\xE1ch (kho\u1EA3ng c\xE1ch, c\xF4ng vi\u1EC7c, \xFD ki\u1EBFn gia \u0111\xECnh). D\xE2n gian xem \u0111\xE2y l\xE0 duy\xEAn "\u0111\u1EBFn mu\u1ED9n m\xE0 b\u1EC1n" n\u1EBFu hai ng\u01B0\u1EDDi c\xF9ng v\u01B0\u1EE3t qua. Th\u1EB3ng th\u1EAFn, kh\xF4ng \u0111\u1EC3 chuy\u1EC7n nh\u1ECF th\xE0nh kh\xFAc m\u1EAFc l\xE0 c\xE1ch t\u1ED1t nh\u1EA5t.');
  T$_anonymous_$doi_fqqgzb(this_0, 'C\u1EE5c \u2013 M\u1EC7nh', 'C\u1EE5c (Th\u1EE7y nh\u1ECB c\u1EE5c, M\u1ED9c tam c\u1EE5c\u2026) l\xE0 "\u0111\u1EA5t" nu\xF4i l\xE1 s\u1ED1, M\u1EC7nh l\xE0 b\u1EA3n th\xE2n. C\u1EE5c c\u1EE7a ng\u01B0\u1EDDi n\xE0y h\u1EE3p M\u1EC7nh ng\u01B0\u1EDDi kia ngh\u0129a l\xE0 m\xF4i tr\u01B0\u1EDDng m\u1ED7i ng\u01B0\u1EDDi t\u1EA1o ra gi\xFAp ng\u01B0\u1EDDi kia ph\xE1t tri\u1EC3n. \u1EDE \u0111\xE2y hai chi\u1EC1u \u0111\u1EC1u thu\u1EADn: hai b\u1EA1n l\xE0 ch\u1ED7 d\u1EF1a cho s\u1EF1 nghi\u1EC7p, ch\xED h\u01B0\u1EDBng c\u1EE7a nhau.', 'Ch\u1EC9 m\u1ED9t chi\u1EC1u C\u1EE5c \u2013 M\u1EC7nh thu\u1EADn: m\u1ED9t ng\u01B0\u1EDDi n\xE2ng \u0111\u1EE1 ng\u01B0\u1EDDi kia r\xF5 h\u01A1n chi\u1EC1u ng\u01B0\u1EE3c l\u1EA1i. Ng\u01B0\u1EDDi \u0111\u01B0\u1EE3c n\xE2ng \u0111\u1EE1 n\xEAn ch\u1EE7 \u0111\u1ED9ng ghi nh\u1EADn v\xE0 h\u1ED7 tr\u1EE3 l\u1EA1i b\u1EB1ng vi\u1EC7c c\u1EE5 th\u1EC3 \u0111\u1EC3 s\u1EF1 g\u1EAFn b\xF3 c\xE2n b\u1EB1ng.', 'C\u1EE5c v\xE0 M\u1EC7nh hai b\xEAn ch\u01B0a thu\u1EADn: m\u1ED7i ng\u01B0\u1EDDi c\xF3 h\u01B0\u1EDBng ph\xE1t tri\u1EC3n ri\xEAng, ch\u01B0a t\u1EF1 nhi\xEAn k\xE9o nhau \u0111i c\xF9ng. N\xEAn \u0111\u1EB7t chung v\xE0i m\u1EE5c ti\xEAu c\u1EE5 th\u1EC3 (ti\u1EBFt ki\u1EC7m, mua nh\xE0, h\u1ECDc h\xE0nh) v\xE0 c\xF9ng theo d\xF5i \u0111\u1EC3 hai con \u0111\u01B0\u1EDDng g\u1EB7p nhau.');
  T$_anonymous_$cmc_fqqg6q(this_0, 'M\u1EC7nh cha m\u1EB9 \u2013 con', 'M\u1EC7nh cha m\u1EB9 v\xE0 con t\u01B0\u01A1ng sinh: trong nh\xE0 c\xF3 m\u1ED9t chi\u1EC1u n\xE2ng \u0111\u1EE1 t\u1EF1 nhi\xEAn. N\u1EBFu m\u1EC7nh cha m\u1EB9 sinh m\u1EC7nh con, cha m\u1EB9 l\xE0 ngu\u1ED3n nu\xF4i d\u01B0\u1EE1ng, con l\u1EDBn l\xEAn trong s\u1EF1 che ch\u1EDF; n\u1EBFu m\u1EC7nh con sinh m\u1EC7nh cha m\u1EB9, con l\xE0 ni\u1EC1m vui v\xE0 ch\u1ED7 d\u1EF1a tinh th\u1EA7n c\u1EE7a cha m\u1EB9. H\xE3y \u0111\u1EC3 chi\u1EC1u n\xE2ng \u0111\u1EE1 \u1EA5y \u0111i k\xE8m s\u1EF1 t\xF4n tr\u1ECDng, \u0111\u1EC3 con t\u1EF1 tin ch\u1EE9 kh\xF4ng ph\u1EE5 thu\u1ED9c.', 'M\u1EC7nh cha m\u1EB9 v\xE0 con c\xF9ng h\xE0nh ho\u1EB7c b\xECnh h\xF2a: t\xEDnh n\u1EBFt gi\u1ED1ng nhau nhi\u1EC1u, d\u1EC5 hi\u1EC3u nhau nh\u01B0ng c\u0169ng d\u1EC5 "c\u1EE9ng" gi\u1ED1ng nhau. Cha m\u1EB9 nh\xECn th\u1EA5y m\xECnh trong con, n\xEAn c\xE0ng c\u1EA7n ki\xEAn nh\u1EABn v\u1EDBi ch\xEDnh nh\u1EEFng n\xE9t m\xECnh t\u1EEBng c\xF3.', 'M\u1EC7nh cha m\u1EB9 v\xE0 con kh\u1EAFc nhau: c\xE1ch ngh\u0129 hai th\u1EBF h\u1EC7 kh\xE1c nhau r\xF5, \u0111\xF4i khi cha m\u1EB9 th\u1EA5y con "kh\xF4ng gi\u1ED1ng m\xECnh". \u0110\xE2y l\xE0 chuy\u1EC7n b\xECnh th\u01B0\u1EDDng; d\xE2n gian khuy\xEAn cha m\u1EB9 m\u1EC1m m\u1ECFng, khen nhi\u1EC1u h\u01A1n ch\xEA, \u0111\u1EC3 con \u0111\u01B0\u1EE3c ch\u1ECDn trong nh\u1EEFng vi\u1EC7c nh\u1ECF. M\xE0u s\u1EAFc, \u0111\u1ED3 d\xF9ng thu\u1ED9c h\xE0nh trung gian trong ph\xF2ng con l\xE0 c\xE1ch nh\u1EAFc c\u1EA3 nh\xE0 gi\u1EEF h\xF2a kh\xED.');
  T$_anonymous_$cmc_fqqg6q(this_0, 'Thi\xEAn can', 'Can n\u0103m sinh c\u1EE7a cha m\u1EB9 v\xE0 con thu\u1ED9c c\u1EB7p ng\u0169 h\u1EE3p (Gi\xE1p\u2013K\u1EF7, \u1EA4t\u2013Canh, B\xEDnh\u2013T\xE2n, \u0110inh\u2013Nh\xE2m, M\u1EADu\u2013Qu\xFD): c\xE1ch ngh\u0129 c\u1EE7a hai th\u1EBF h\u1EC7 d\u1EC5 g\u1EB7p nhau. Khi con l\u1EDBn, con d\u1EC5 \u0111\xF3n nh\u1EADn l\u1EDDi khuy\xEAn c\u1EE7a cha m\u1EB9 v\xE0 cha m\u1EB9 c\u0169ng d\u1EC5 hi\u1EC3u l\u1EF1a ch\u1ECDn c\u1EE7a con. H\xE3y gi\u1EEF th\xF3i quen c\xF9ng con b\xE0n nh\u1EEFng vi\u1EC7c quan tr\u1ECDng c\u1EE7a con.', 'Can n\u0103m sinh c\u1EE7a cha m\u1EB9 v\xE0 con kh\xF4ng h\u1EE3p kh\xF4ng kh\u1EAFc: m\u1ED7i ng\u01B0\u1EDDi c\xF3 g\xF3c nh\xECn ri\xEAng, kh\xF4ng ai \xE1t ai. L\u1EAFng nghe con gi\u1EA3i th\xEDch tr\u01B0\u1EDBc khi nh\u1EADn x\xE9t, v\xE0 gi\u1EA3i th\xEDch cho con l\xFD do c\u1EE7a nh\u1EEFng \u0111i\u1EC1u cha m\u1EB9 y\xEAu c\u1EA7u, s\u1EBD gi\xFAp hai b\xEAn hi\u1EC3u nhau h\u01A1n qua t\u1EEBng n\u0103m.', 'Can n\u0103m sinh kh\u1EAFc nhau c\xF9ng \xE2m d\u01B0\u01A1ng: cha m\u1EB9 v\xE0 con \u0111\u1EC1u c\xF3 ch\xEDnh ki\u1EBFn m\u1EA1nh. Khi con l\u1EDBn, n\xEAn chuy\u1EC3n d\u1EA7n t\u1EEB "b\u1EA3o con l\xE0m" sang "c\xF9ng con b\xE0n", \u0111\u1EC3 con th\u1EA5y m\xECnh \u0111\u01B0\u1EE3c t\xF4n tr\u1ECDng.');
  T$_anonymous_$cmc_fqqg6q(this_0, '\u0110\u1ECBa chi', 'Con gi\xE1p cha m\u1EB9 v\xE0 con tam h\u1EE3p ho\u1EB7c l\u1EE5c h\u1EE3p: nh\u1ECBp sinh ho\u1EA1t, t\xEDnh kh\xED d\u1EC5 kh\u1EDBp, \u1EDF c\u1EA1nh nhau tho\u1EA3i m\xE1i. \u0110\xE2y l\xE0 n\u1EC1n t\u1ED1t \u0111\u1EC3 c\u1EA3 nh\xE0 c\xF3 nhi\u1EC1u th\u1EDDi gian vui v\u1EBB b\xEAn nhau; nh\u1EEFng n\u1EBFp chung nh\u01B0 b\u1EEFa c\u01A1m t\u1ED1i, \u0111i ch\u01A1i cu\u1ED1i tu\u1EA7n s\u1EBD gi\u1EEF \u0111\u01B0\u1EE3c l\xE2u.', 'Con gi\xE1p cha m\u1EB9 v\xE0 con b\xECnh h\xF2a: kh\xF4ng h\u1EE3p kh\xF4ng xung, nh\u1ECBp s\u1ED1ng kh\xE1c nhau v\u1EEBa ph\u1EA3i. V\xE0i n\u1EBFp chung trong nh\xE0 (gi\u1EDD \u0103n, gi\u1EDD ng\u1EE7, gi\u1EDD ch\u01A1i) \u0111\u1EB7t ra t\u1EEB s\u1EDBm s\u1EBD gi\xFAp con th\u1EA5y y\xEAn t\xE2m v\xE0 cha m\u1EB9 \u0111\u1EE1 ph\u1EA3i nh\u1EAFc nhi\u1EC1u.', 'Con gi\xE1p cha m\u1EB9 v\xE0 con xung ho\u1EB7c h\u1EA1i: nh\u1ECBp s\u1ED1ng, t\xEDnh kh\xED kh\xE1c nhau r\xF5 (m\u1ED9t ng\u01B0\u1EDDi nhanh, m\u1ED9t ng\u01B0\u1EDDi ch\u1EADm). T\xF4n tr\u1ECDng nh\u1ECBp ri\xEAng c\u1EE7a con, \u0111\u1ED3ng th\u1EDDi gi\u1EEF m\u1ED9t kho\u1EA3ng th\u1EDDi gian chung c\u1ED1 \u0111\u1ECBnh m\u1ED7i tu\u1EA7n, l\xE0 c\xE1ch d\xE2n gian khuy\xEAn \u0111\u1EC3 h\xF3a gi\u1EA3i.');
  T$_anonymous_$cmc_fqqg6q(this_0, 'Chi ng\xE0y sinh', 'Chi ng\xE0y sinh c\u1EE7a cha m\u1EB9 v\xE0 con l\u1EE5c h\u1EE3p ho\u1EB7c tam h\u1EE3p: t\xECnh c\u1EA3m g\u1EA7n g\u0169i, con d\u1EC5 t\xE2m s\u1EF1 v\u1EDBi cha m\u1EB9. S\u1EF1 g\u1EAFn b\xF3 n\xE0y qu\xFD nh\u1EA5t \u1EDF tu\u1ED5i d\u1EADy th\xEC, khi con c\u1EA7n ng\u01B0\u1EDDi \u0111\u1EC3 k\u1EC3 chuy\u1EC7n; h\xE3y gi\u1EEF th\xF3i quen tr\xF2 chuy\u1EC7n v\u1EDBi con m\u1ED7i ng\xE0y t\u1EEB khi c\xF2n nh\u1ECF.', 'Chi ng\xE0y sinh c\u1EE7a cha m\u1EB9 v\xE0 con b\xECnh h\xF2a: t\xECnh c\u1EA3m kh\xF4ng t\u1EF1 nhi\xEAn s\u1EB5n c\xF3 m\xE0 \u0111\u01B0\u1EE3c x\xE2y d\u1EA7n. Nh\u1EEFng vi\u1EC7c l\xE0m c\xF9ng nhau nh\u01B0 \u0111\u1ECDc s\xE1ch tr\u01B0\u1EDBc khi ng\u1EE7, n\u1EA5u \u0103n, \u0111i d\u1EA1o l\xE0 c\xE1ch nhanh nh\u1EA5t \u0111\u1EC3 con th\u1EA5y g\u1EA7n cha m\u1EB9.', 'Chi ng\xE0y sinh xung ho\u1EB7c h\u1EA1i: cha m\u1EB9 v\xE0 con b\xE0y t\u1ECF t\xECnh c\u1EA3m theo hai c\xE1ch kh\xE1c nhau. Cha m\u1EB9 n\xEAn h\u1ECDc "ng\xF4n ng\u1EEF" c\u1EE7a con (c\xF3 b\xE9 th\xEDch \xF4m, c\xF3 b\xE9 th\xEDch \u0111\u01B0\u1EE3c khen, c\xF3 b\xE9 th\xEDch \u0111\u01B0\u1EE3c l\xE0m c\xF9ng) \u0111\u1EC3 con c\u1EA3m nh\u1EADn \u0111\u01B0\u1EE3c t\xECnh th\u01B0\u01A1ng.');
  T$_anonymous_$cmc_fqqg6q(this_0, 'Nh\u1EADt ch\u1EE7', 'Nh\u1EADt ch\u1EE7 (can ng\xE0y sinh) c\u1EE7a cha m\u1EB9 v\xE0 con h\u1EE3p ho\u1EB7c t\u01B0\u01A1ng sinh: con ng\u01B0\u1EDDi b\xEAn trong c\u1EE7a hai b\xEAn b\u1ED5 tr\u1EE3 nhau. Cha m\u1EB9 th\u01B0\u1EDDng \u0111o\xE1n \u0111\u01B0\u1EE3c con \u0111ang ngh\u0129 g\xEC, v\xE0 con c\u0169ng d\u1EC5 c\u1EA3m nh\u1EADn \u0111\u01B0\u1EE3c s\u1EF1 quan t\xE2m c\u1EE7a cha m\u1EB9.', 'Nh\u1EADt ch\u1EE7 cha m\u1EB9 v\xE0 con b\xECnh h\xF2a (c\xF9ng h\xE0nh, ho\u1EB7c kh\u1EAFc nh\u1EB9 do kh\xE1c \xE2m d\u01B0\u01A1ng): hai c\xE1 t\xEDnh ngang nhau. Con s\u1EDBm c\xF3 \xFD ki\u1EBFn ri\xEAng; cha m\u1EB9 t\xF4n tr\u1ECDng \xFD ki\u1EBFn \u1EA5y t\u1EEB nh\u1ECF th\xEC con l\u1EDBn l\xEAn t\u1EF1 tin v\xE0 c\u1EDFi m\u1EDF v\u1EDBi cha m\u1EB9.', 'Nh\u1EADt ch\u1EE7 cha m\u1EB9 v\xE0 con kh\u1EAFc nhau c\xF9ng \xE2m d\u01B0\u01A1ng: con c\xF3 c\xE1 t\xEDnh m\u1EA1nh, kh\xF4ng d\u1EC5 "b\u1EA3o g\xEC nghe n\u1EA5y". \u0110\xF3 th\u01B0\u1EDDng l\xE0 d\u1EA5u hi\u1EC7u con \u0111\u1ED9c l\u1EADp, c\xF3 ch\xEDnh ki\u1EBFn; cha m\u1EB9 n\xEAn giao cho con vi\u1EC7c v\u1EEBa s\u1EE9c v\xE0 \u0111\u1EC3 con t\u1EF1 ch\u1ECBu tr\xE1ch nhi\u1EC7m.');
  T$_anonymous_$cmc_fqqg6q(this_0, 'Ng\u0169 h\xE0nh b\u1ED5 tr\u1EE3', 'H\xE0nh m\xE0 cha m\u1EB9 thi\u1EBFu l\u1EA1i l\xE0 h\xE0nh con c\xF3 nhi\u1EC1u (c\xF3 khi c\u1EA3 hai chi\u1EC1u): hai th\u1EBF h\u1EC7 b\xF9 \u0111\u1EAFp cho nhau. D\xE2n gian xem \u0111\xE2y l\xE0 con "\u0111\u1EE1" cho cha m\u1EB9; trong \u0111\u1EDDi s\u1ED1ng, con l\u1EDBn l\xEAn th\u01B0\u1EDDng gi\u1ECFi \u0111\xFAng vi\u1EC7c cha m\u1EB9 ng\u1EA1i.', 'Cha m\u1EB9 v\xE0 con ch\u01B0a b\xF9 h\xE0nh cho nhau nhi\u1EC1u, nh\u01B0ng c\u0169ng kh\xF4ng l\xE0m l\u1EC7ch th\xEAm h\xE0nh y\u1EBFu c\u1EE7a nhau. M\u1ED7i ng\u01B0\u1EDDi t\u1EF1 c\xE2n b\u1EB1ng h\xE0nh c\u1EE7a m\xECnh qua m\xE0u s\u1EAFc, s\u1EDF th\xEDch, m\xF4i tr\u01B0\u1EDDng s\u1ED1ng; v\u1EDBi con, cho con th\u1EED nhi\u1EC1u ho\u1EA1t \u0111\u1ED9ng kh\xE1c nhau l\xE0 c\xE1ch b\u1ED5 sung t\u1EF1 nhi\xEAn nh\u1EA5t.', 'Cha m\u1EB9 v\xE0 con c\xF9ng y\u1EBFu m\u1ED9t s\u1ED1 h\xE0nh n\xEAn c\u1EA7n b\u1ED5 sung t\u1EEB b\xEAn ngo\xE0i. M\xE0u s\u1EAFc ph\xF2ng con, ho\u1EA1t \u0111\u1ED9ng ngo\xE0i tr\u1EDDi, b\u1EA1n b\xE8 v\xE0 th\u1EA7y c\xF4 l\xE0 nh\u1EEFng ngu\u1ED3n b\u1ED5 sung m\xE0 gia \u0111\xECnh c\xF3 th\u1EC3 ch\u1EE7 \u0111\u1ED9ng ch\u1ECDn cho con.');
  T$_anonymous_$cmc_fqqg6q(this_0, 'T\u1EED T\u1EE9c', 'Cung T\u1EED T\u1EE9c c\u1EE7a cha m\u1EB9 m\xF4 t\u1EA3 c\xE1ch cha m\u1EB9 h\xECnh dung v\u1EC1 ng\u01B0\u1EDDi con c\u1EE7a m\xECnh; \u0111\u1EB7t c\u1EA1nh cung M\u1EC7nh c\u1EE7a con \u0111\u1EC3 xem c\xF3 kh\u1EDBp kh\xF4ng. \u1EDE \u0111\xE2y hai cung tr\xF9ng ch\xEDnh tinh ho\u1EB7c t\u01B0\u01A1ng sinh/t\u01B0\u01A1ng h\xF2a: con c\xF3 nhi\u1EC1u n\xE9t \u0111\xFAng nh\u01B0 cha m\u1EB9 h\xECnh dung, cha m\u1EB9 d\u1EC5 th\u1EA5u hi\u1EC3u v\xE0 \u0111\u1ED3ng h\xE0nh c\xF9ng con.', 'M\u1ED9t trong hai cung kh\xF4ng c\xF3 ch\xEDnh tinh (v\xF4 ch\xEDnh di\u1EC7u): h\xECnh dung c\u1EE7a cha m\u1EB9 v\u1EC1 con ch\u01B0a r\xF5 n\xE9t, cha m\u1EB9 s\u1EBD kh\xE1m ph\xE1 con d\u1EA7n theo t\u1EEBng giai \u0111o\u1EA1n l\u1EDBn.', 'Ng\u0169 h\xE0nh ch\xEDnh tinh hai cung kh\u1EAFc nhau: con c\xF3 nh\u1EEFng n\xE9t kh\xE1c v\u1EDBi \u0111i\u1EC1u cha m\u1EB9 h\xECnh dung. Ch\u1EA5p nh\u1EADn con c\xF3 c\xE1 t\xEDnh ri\xEAng v\xE0 kh\xF4ng so s\xE1nh con v\u1EDBi ng\u01B0\u1EDDi kh\xE1c l\xE0 c\xE1ch t\u1ED1t nh\u1EA5t \u0111\u1EC3 con ph\xE1t tri\u1EC3n \u0111\xFAng v\u1EDBi m\xECnh.');
  T$_anonymous_$cmc_fqqg6q(this_0, 'Ph\u1EE5 M\u1EABu', 'Cung Ph\u1EE5 M\u1EABu c\u1EE7a con m\xF4 t\u1EA3 h\xECnh \u1EA3nh cha m\u1EB9 trong l\xF2ng con. \u1EDE \u0111\xE2y cung n\xE0y kh\u1EDBp v\u1EDBi cung M\u1EC7nh c\u1EE7a cha m\u1EB9: con th\u1EA5y cha m\u1EB9 \u0111\xFAng nh\u01B0 m\xECnh c\u1EA7n, g\u1EAFn b\xF3 v\xE0 d\u1EC5 tr\xF2 chuy\u1EC7n.', 'Cung Ph\u1EE5 M\u1EABu c\u1EE7a con ho\u1EB7c cung M\u1EC7nh c\u1EE7a cha m\u1EB9 v\xF4 ch\xEDnh di\u1EC7u (kh\xF4ng c\xF3 ch\xEDnh tinh), n\xEAn ch\u01B0a so \u0111\u01B0\u1EE3c r\xF5 r\xE0ng. S\u1EF1 g\u1EAFn b\xF3 l\xFAc n\xE0y \u0111\u01B0\u1EE3c x\xE2y d\u1EA7n qua th\u1EDDi gian ri\xEAng cha m\u1EB9 d\xE0nh cho con; ph\u1EA7n so s\xE1nh t\u1EEBng c\u1EB7p cung b\xEAn d\u01B0\u1EDBi v\u1EABn cho v\xE0i n\xE9t tham kh\u1EA3o.', 'Cung Ph\u1EE5 M\u1EABu c\u1EE7a con v\xE0 cung M\u1EC7nh c\u1EE7a cha m\u1EB9 kh\u1EAFc nhau: con mong \u1EDF cha m\u1EB9 m\u1ED9t ki\u1EC3u quan t\xE2m kh\xE1c v\u1EDBi c\xE1ch cha m\u1EB9 \u0111ang l\xE0m. D\xE0nh th\u1EDDi gian ri\xEAng v\u1EDBi con v\xE0 h\u1ECFi con th\xEDch \u0111\u01B0\u1EE3c quan t\xE2m th\u1EBF n\xE0o s\u1EBD gi\xFAp hai b\xEAn g\u1EA7n nhau.');
  T$_anonymous_$cmc_fqqg6q(this_0, 'C\u1EE5c \u2013 M\u1EC7nh', 'C\u1EE5c v\xE0 M\u1EC7nh c\u1EE7a cha m\u1EB9 v\xE0 con thu\u1EADn c\u1EA3 hai chi\u1EC1u: m\xF4i tr\u01B0\u1EDDng cha m\u1EB9 t\u1EA1o ra gi\xFAp con ph\xE1t tri\u1EC3n, v\xE0 con c\u0169ng \u0111em l\u1EA1i \u0111\u1ED9ng l\u1EF1c cho cha m\u1EB9. \u0110\xE2y l\xE0 d\u1EA5u hi\u1EC7u gia \u0111\xECnh c\xF9ng \u0111i l\xEAn; h\xE3y \u0111\u1EC3 con tham gia v\xE0o nh\u1EEFng d\u1EF1 \u0111\u1ECBnh chung c\u1EE7a c\u1EA3 nh\xE0.', 'Ch\u1EC9 m\u1ED9t chi\u1EC1u C\u1EE5c \u2013 M\u1EC7nh thu\u1EADn: m\u1ED9t b\xEAn n\xE2ng \u0111\u1EE1 b\xEAn kia r\xF5 h\u01A1n chi\u1EC1u ng\u01B0\u1EE3c l\u1EA1i. \u0110i\u1EC1u n\xE0y r\u1EA5t b\xECnh th\u01B0\u1EDDng gi\u1EEFa cha m\u1EB9 v\xE0 con; c\u1EA3 nh\xE0 n\xEAn ghi nh\u1EADn c\xF4ng s\u1EE9c c\u1EE7a nhau \u0111\u1EC3 con bi\u1EBFt qu\xFD s\u1EF1 ch\u0103m lo v\xE0 cha m\u1EB9 th\u1EA5y ni\u1EC1m vui t\u1EEB con.', 'C\u1EE5c v\xE0 M\u1EC7nh hai b\xEAn ch\u01B0a thu\u1EADn: con c\xF3 h\u01B0\u1EDBng ph\xE1t tri\u1EC3n ri\xEAng. Cha m\u1EB9 n\xEAn quan s\xE1t s\u1EDF th\xEDch, n\u0103ng khi\u1EBFu th\u1EADt c\u1EE7a con \u0111\u1EC3 \u0111\u1ED3ng h\xE0nh thay v\xEC \u0111\u1ECBnh h\u01B0\u1EDBng s\u1EB5n.');
  tmp.vl_1 = this_0.z5();
}
protoOf(CompatTexts).wl = function (mode, name, v) {
  // Inline function 'kotlin.collections.filter' call
  // Inline function 'kotlin.collections.filterTo' call
  var this_0 = this.vl_1.m1();
  var destination = ArrayList_init_$Create$();
  var tmp0_iterator = this_0.g();
  while (tmp0_iterator.h()) {
    var element = tmp0_iterator.i();
    // Inline function 'com.tuvi.core.CompatTexts.explain.<anonymous>' call
    if (element.om_1 === mode && element.qm_1.equals(v) && startsWith(name, element.pm_1)) {
      destination.e(element);
    }
  }
  var keys = destination;
  var tmp$ret$3;
  $l$block_0: {
    // Inline function 'kotlin.collections.maxByOrNull' call
    var iterator = keys.g();
    if (!iterator.h()) {
      tmp$ret$3 = null;
      break $l$block_0;
    }
    var maxElem = iterator.i();
    if (!iterator.h()) {
      tmp$ret$3 = maxElem;
      break $l$block_0;
    }
    // Inline function 'com.tuvi.core.CompatTexts.explain.<anonymous>' call
    var maxValue = maxElem.pm_1.length;
    do {
      var e = iterator.i();
      // Inline function 'com.tuvi.core.CompatTexts.explain.<anonymous>' call
      var v_0 = e.pm_1.length;
      if (compareTo(maxValue, v_0) < 0) {
        maxElem = e;
        maxValue = v_0;
      }
    }
     while (iterator.h());
    tmp$ret$3 = maxElem;
  }
  var tmp0_safe_receiver = tmp$ret$3;
  var tmp;
  if (tmp0_safe_receiver == null) {
    tmp = null;
  } else {
    // Inline function 'kotlin.let' call
    // Inline function 'kotlin.contracts.contract' call
    // Inline function 'com.tuvi.core.CompatTexts.explain.<anonymous>' call
    tmp = CompatTexts_getInstance().vl_1.l1(tmp0_safe_receiver);
  }
  var tmp1_elvis_lhs = tmp;
  return tmp1_elvis_lhs == null ? '' : tmp1_elvis_lhs;
};
var CompatTexts_instance;
function CompatTexts_getInstance() {
  if (CompatTexts_instance == null)
    new CompatTexts();
  return CompatTexts_instance;
}
var Verdict_TOT_instance;
var Verdict_BINH_instance;
var Verdict_XAU_instance;
var Verdict_entriesInitialized;
function Verdict_initEntries() {
  if (Verdict_entriesInitialized)
    return Unit_instance;
  Verdict_entriesInitialized = true;
  Verdict_TOT_instance = new Verdict('TOT', 0, 'T\u1ED1t', 2);
  Verdict_BINH_instance = new Verdict('BINH', 1, 'B\xECnh th\u01B0\u1EDDng', 1);
  Verdict_XAU_instance = new Verdict('XAU', 2, 'C\u1EA7n l\u01B0u \xFD', 0);
}
function Verdict(name, ordinal, label, points) {
  Enum.call(this, name, ordinal);
  this.yi_1 = label;
  this.zi_1 = points;
}
function Criterion(name, verdict, detail) {
  this.aj_1 = name;
  this.bj_1 = verdict;
  this.cj_1 = detail;
}
protoOf(Criterion).rm = function (name, verdict, detail) {
  return new Criterion(name, verdict, detail);
};
protoOf(Criterion).rl = function (name, verdict, detail, $super) {
  name = name === VOID ? this.aj_1 : name;
  verdict = verdict === VOID ? this.bj_1 : verdict;
  detail = detail === VOID ? this.cj_1 : detail;
  return $super === VOID ? this.rm(name, verdict, detail) : $super.rm.call(this, name, verdict, detail);
};
protoOf(Criterion).toString = function () {
  return 'Criterion(name=' + this.aj_1 + ', verdict=' + this.bj_1.toString() + ', detail=' + this.cj_1 + ')';
};
protoOf(Criterion).hashCode = function () {
  var result = getStringHashCode(this.aj_1);
  result = imul_0(result, 31) + this.bj_1.hashCode() | 0;
  result = imul_0(result, 31) + getStringHashCode(this.cj_1) | 0;
  return result;
};
protoOf(Criterion).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof Criterion))
    return false;
  var tmp0_other_with_cast = other instanceof Criterion ? other : THROW_CCE();
  if (!(this.aj_1 === tmp0_other_with_cast.aj_1))
    return false;
  if (!this.bj_1.equals(tmp0_other_with_cast.bj_1))
    return false;
  if (!(this.cj_1 === tmp0_other_with_cast.cj_1))
    return false;
  return true;
};
function Person(lunarYear, gender) {
  this.ol_1 = lunarYear;
  this.pl_1 = gender;
}
protoOf(Person).sm = function () {
  return CanChi_getInstance().yb(this.ol_1);
};
protoOf(Person).tm = function () {
  return CanChi_getInstance().zb(this.ol_1);
};
protoOf(Person).xl = function () {
  return CanChi_getInstance().v9(this.ol_1);
};
protoOf(Person).qj = function () {
  return CanChi_getInstance().cc(this.sm(), this.tm());
};
protoOf(Person).toString = function () {
  return 'Person(lunarYear=' + this.ol_1 + ', gender=' + this.pl_1.toString() + ')';
};
protoOf(Person).hashCode = function () {
  var result = this.ol_1;
  result = imul_0(result, 31) + this.pl_1.hashCode() | 0;
  return result;
};
protoOf(Person).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof Person))
    return false;
  var tmp0_other_with_cast = other instanceof Person ? other : THROW_CCE();
  if (!(this.ol_1 === tmp0_other_with_cast.ol_1))
    return false;
  if (!this.pl_1.equals(tmp0_other_with_cast.pl_1))
    return false;
  return true;
};
var Kua_KHAM_instance;
var Kua_KHON_instance;
var Kua_CHAN_instance;
var Kua_TON_instance;
var Kua_CAN_instance;
var Kua_DOAI_instance;
var Kua_CAN_SON_instance;
var Kua_LY_instance;
function Companion_10() {
}
protoOf(Companion_10).um = function (number) {
  var tmp$ret$1;
  $l$block: {
    // Inline function 'kotlin.collections.first' call
    var tmp0_iterator = get_entries_0().g();
    while (tmp0_iterator.h()) {
      var element = tmp0_iterator.i();
      // Inline function 'com.tuvi.core.Companion.of.<anonymous>' call
      if (element.am_1 === number) {
        tmp$ret$1 = element;
        break $l$block;
      }
    }
    throw NoSuchElementException_init_$Create$_0('Collection contains no element matching the predicate.');
  }
  return tmp$ret$1;
};
var Companion_instance_10;
function Companion_getInstance_10() {
  return Companion_instance_10;
}
function values_0() {
  return [Kua_KHAM_getInstance(), Kua_KHON_getInstance(), Kua_CHAN_getInstance(), Kua_TON_getInstance(), Kua_CAN_getInstance(), Kua_DOAI_getInstance(), Kua_CAN_SON_getInstance(), Kua_LY_getInstance()];
}
function get_entries_0() {
  if ($ENTRIES_0 == null)
    $ENTRIES_0 = enumEntries(values_0());
  return $ENTRIES_0;
}
var Kua_entriesInitialized;
function Kua_initEntries() {
  if (Kua_entriesInitialized)
    return Unit_instance;
  Kua_entriesInitialized = true;
  Kua_KHAM_instance = new Kua('KHAM', 0, 1, 'Kh\u1EA3m', 'B\u1EAFc', Element_THUY_getInstance());
  Kua_KHON_instance = new Kua('KHON', 1, 2, 'Kh\xF4n', 'T\xE2y Nam', Element_THO_getInstance());
  Kua_CHAN_instance = new Kua('CHAN', 2, 3, 'Ch\u1EA5n', '\u0110\xF4ng', Element_MOC_getInstance());
  Kua_TON_instance = new Kua('TON', 3, 4, 'T\u1ED1n', '\u0110\xF4ng Nam', Element_MOC_getInstance());
  Kua_CAN_instance = new Kua('CAN', 4, 6, 'C\xE0n', 'T\xE2y B\u1EAFc', Element_KIM_getInstance());
  Kua_DOAI_instance = new Kua('DOAI', 5, 7, '\u0110o\xE0i', 'T\xE2y', Element_KIM_getInstance());
  Kua_CAN_SON_instance = new Kua('CAN_SON', 6, 8, 'C\u1EA5n', '\u0110\xF4ng B\u1EAFc', Element_THO_getInstance());
  Kua_LY_instance = new Kua('LY', 7, 9, 'Ly', 'Nam', Element_HOA_getInstance());
}
var $ENTRIES_0;
function Kua(name, ordinal, number, label, direction, element) {
  Enum.call(this, name, ordinal);
  this.am_1 = number;
  this.bm_1 = label;
  this.cm_1 = direction;
  this.dm_1 = element;
}
protoOf(Kua).vm = function () {
  return setOf_0([Kua_KHAM_getInstance(), Kua_CHAN_getInstance(), Kua_TON_getInstance(), Kua_LY_getInstance()]).f1(this);
};
protoOf(Kua).wm = function () {
  return this.vm() ? '\u0110\xF4ng t\u1EE9 m\u1EC7nh' : 'T\xE2y t\u1EE9 m\u1EC7nh';
};
function DirectionInfo(star, good, direction, meaning) {
  this.xm_1 = star;
  this.ym_1 = good;
  this.zm_1 = direction;
  this.an_1 = meaning;
}
protoOf(DirectionInfo).toString = function () {
  return 'DirectionInfo(star=' + this.xm_1 + ', good=' + this.ym_1 + ', direction=' + this.zm_1 + ', meaning=' + this.an_1 + ')';
};
protoOf(DirectionInfo).hashCode = function () {
  var result = getStringHashCode(this.xm_1);
  result = imul_0(result, 31) + getBooleanHashCode(this.ym_1) | 0;
  result = imul_0(result, 31) + getStringHashCode(this.zm_1) | 0;
  result = imul_0(result, 31) + getStringHashCode(this.an_1) | 0;
  return result;
};
protoOf(DirectionInfo).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof DirectionInfo))
    return false;
  var tmp0_other_with_cast = other instanceof DirectionInfo ? other : THROW_CCE();
  if (!(this.xm_1 === tmp0_other_with_cast.xm_1))
    return false;
  if (!(this.ym_1 === tmp0_other_with_cast.ym_1))
    return false;
  if (!(this.zm_1 === tmp0_other_with_cast.zm_1))
    return false;
  if (!(this.an_1 === tmp0_other_with_cast.an_1))
    return false;
  return true;
};
function BatTrach() {
  BatTrach_instance = this;
  this.em_1 = listOf_0([to('Sinh Kh\xED', 't\xE0i l\u1ED9c, c\xF4ng danh'), to('Thi\xEAn Y', 's\u1EE9c kh\u1ECFe, qu\xFD nh\xE2n'), to('Di\xEAn Ni\xEAn', 'h\xF2a thu\u1EADn, b\u1EC1n l\xE2u'), to('Ph\u1EE5c V\u1ECB', 'b\xECnh an, h\u1ECDc h\xE0nh'), to('H\u1ECDa H\u1EA1i', 'th\u1ECB phi, r\u1EAFc r\u1ED1i nh\u1ECF'), to('Ng\u0169 Qu\u1EF7', 'hao t\xE0i, tranh c\xE3i'), to('L\u1EE5c S\xE1t', 'b\u1EA5t h\xF2a, ki\u1EC7n t\u1EE5ng'), to('Tuy\u1EC7t M\u1EC7nh', '\u0111\u1EA1i k\u1EF5, t\u1ED5n h\u1EA1i')]);
  this.fm_1 = mapOf([to(Kua_KHAM_getInstance(), listOf_0([Kua_TON_getInstance(), Kua_CHAN_getInstance(), Kua_LY_getInstance(), Kua_KHAM_getInstance(), Kua_DOAI_getInstance(), Kua_CAN_SON_getInstance(), Kua_CAN_getInstance(), Kua_KHON_getInstance()])), to(Kua_LY_getInstance(), listOf_0([Kua_CHAN_getInstance(), Kua_TON_getInstance(), Kua_KHAM_getInstance(), Kua_LY_getInstance(), Kua_CAN_SON_getInstance(), Kua_DOAI_getInstance(), Kua_KHON_getInstance(), Kua_CAN_getInstance()])), to(Kua_CHAN_getInstance(), listOf_0([Kua_LY_getInstance(), Kua_KHAM_getInstance(), Kua_TON_getInstance(), Kua_CHAN_getInstance(), Kua_KHON_getInstance(), Kua_CAN_getInstance(), Kua_CAN_SON_getInstance(), Kua_DOAI_getInstance()])), to(Kua_TON_getInstance(), listOf_0([Kua_KHAM_getInstance(), Kua_LY_getInstance(), Kua_CHAN_getInstance(), Kua_TON_getInstance(), Kua_CAN_getInstance(), Kua_KHON_getInstance(), Kua_DOAI_getInstance(), Kua_CAN_SON_getInstance()])), to(Kua_CAN_getInstance(), listOf_0([Kua_DOAI_getInstance(), Kua_CAN_SON_getInstance(), Kua_KHON_getInstance(), Kua_CAN_getInstance(), Kua_TON_getInstance(), Kua_CHAN_getInstance(), Kua_KHAM_getInstance(), Kua_LY_getInstance()])), to(Kua_KHON_getInstance(), listOf_0([Kua_CAN_SON_getInstance(), Kua_DOAI_getInstance(), Kua_CAN_getInstance(), Kua_KHON_getInstance(), Kua_CHAN_getInstance(), Kua_TON_getInstance(), Kua_LY_getInstance(), Kua_KHAM_getInstance()])), to(Kua_CAN_SON_getInstance(), listOf_0([Kua_KHON_getInstance(), Kua_CAN_getInstance(), Kua_DOAI_getInstance(), Kua_CAN_SON_getInstance(), Kua_LY_getInstance(), Kua_KHAM_getInstance(), Kua_CHAN_getInstance(), Kua_TON_getInstance()])), to(Kua_DOAI_getInstance(), listOf_0([Kua_CAN_getInstance(), Kua_KHON_getInstance(), Kua_CAN_SON_getInstance(), Kua_DOAI_getInstance(), Kua_KHAM_getInstance(), Kua_LY_getInstance(), Kua_TON_getInstance(), Kua_CHAN_getInstance()]))]);
}
protoOf(BatTrach).gm = function (lunarYear, gender) {
  var s = lunarYear;
  while (s > 9) {
    // Inline function 'kotlin.text.sumOf' call
    var sum = 0;
    var indexedObject = s.toString();
    var inductionVariable = 0;
    while (inductionVariable < charSequenceLength(indexedObject)) {
      var element = charSequenceGet(indexedObject, inductionVariable);
      inductionVariable = inductionVariable + 1 | 0;
      var tmp = sum;
      // Inline function 'com.tuvi.core.BatTrach.kua.<anonymous>' call
      sum = tmp + Char__minus_impl_a2frrh(element, _Char___init__impl__6a9atx(48)) | 0;
    }
    s = sum;
  }
  var k = gender.equals(Gender_NAM_getInstance()) ? 11 - s | 0 : s + 4 | 0;
  if (k > 9)
    k = k - 9 | 0;
  if (k === 5)
    k = gender.equals(Gender_NAM_getInstance()) ? 2 : 8;
  return Companion_instance_10.um(k);
};
protoOf(BatTrach).bn = function (kua) {
  // Inline function 'kotlin.collections.mapIndexed' call
  var this_0 = getValue(this.fm_1, kua);
  // Inline function 'kotlin.collections.mapIndexedTo' call
  var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
  var index = 0;
  var tmp0_iterator = this_0.g();
  while (tmp0_iterator.h()) {
    var item = tmp0_iterator.i();
    // Inline function 'com.tuvi.core.BatTrach.directions.<anonymous>' call
    var tmp1 = index;
    index = tmp1 + 1 | 0;
    var i = checkIndexOverflow(tmp1);
    var tmp$ret$0 = new DirectionInfo(BatTrach_getInstance().em_1.k(i).d7_1, i < 4, item.cm_1, BatTrach_getInstance().em_1.k(i).e7_1);
    destination.e(tmp$ret$0);
  }
  return destination;
};
protoOf(BatTrach).cn = function (a, b) {
  var i = getValue(this.fm_1, a).h1(b);
  return to(this.em_1.k(i).d7_1, i < 4);
};
var BatTrach_instance;
function BatTrach_getInstance() {
  if (BatTrach_instance == null)
    new BatTrach();
  return BatTrach_instance;
}
function CompatibilityResult(criteria, score, maxScore, summary) {
  this.gk_1 = criteria;
  this.hk_1 = score;
  this.ik_1 = maxScore;
  this.jk_1 = summary;
}
protoOf(CompatibilityResult).toString = function () {
  return 'CompatibilityResult(criteria=' + toString_1(this.gk_1) + ', score=' + this.hk_1 + ', maxScore=' + this.ik_1 + ', summary=' + this.jk_1 + ')';
};
protoOf(CompatibilityResult).hashCode = function () {
  var result = hashCode(this.gk_1);
  result = imul_0(result, 31) + this.hk_1 | 0;
  result = imul_0(result, 31) + this.ik_1 | 0;
  result = imul_0(result, 31) + getStringHashCode(this.jk_1) | 0;
  return result;
};
protoOf(CompatibilityResult).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof CompatibilityResult))
    return false;
  var tmp0_other_with_cast = other instanceof CompatibilityResult ? other : THROW_CCE();
  if (!equals(this.gk_1, tmp0_other_with_cast.gk_1))
    return false;
  if (!(this.hk_1 === tmp0_other_with_cast.hk_1))
    return false;
  if (!(this.ik_1 === tmp0_other_with_cast.ik_1))
    return false;
  if (!(this.jk_1 === tmp0_other_with_cast.jk_1))
    return false;
  return true;
};
function Compatibility() {
  Compatibility_instance = this;
  this.kk_1 = listOf_0([Element_MOC_getInstance(), Element_MOC_getInstance(), Element_HOA_getInstance(), Element_HOA_getInstance(), Element_THO_getInstance(), Element_THO_getInstance(), Element_KIM_getInstance(), Element_KIM_getInstance(), Element_THUY_getInstance(), Element_THUY_getInstance()]);
  this.lk_1 = setOf_0([setOf_0([0, 1]), setOf_0([2, 11]), setOf_0([3, 10]), setOf_0([4, 9]), setOf_0([5, 8]), setOf_0([6, 7])]);
  var tmp = this;
  // Inline function 'kotlin.collections.map' call
  var this_0 = until(0, 6);
  // Inline function 'kotlin.collections.mapTo' call
  var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
  var inductionVariable = this_0.v7_1;
  var last = this_0.w7_1;
  if (inductionVariable <= last)
    do {
      var item = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      // Inline function 'com.tuvi.core.Compatibility.LUC_XUNG.<anonymous>' call
      var it = item;
      var tmp$ret$0 = setOf_0([it, it + 6 | 0]);
      destination.e(tmp$ret$0);
    }
     while (!(item === last));
  tmp.mk_1 = toSet_0(destination);
  this.nk_1 = setOf_0([setOf_0([0, 7]), setOf_0([1, 6]), setOf_0([2, 5]), setOf_0([3, 4]), setOf_0([8, 11]), setOf_0([9, 10])]);
}
protoOf(Compatibility).dn = function (a, b) {
  var ea = a.qj().xb_1;
  var eb = b.qj().xb_1;
  var text = a.qj().wb_1 + ' (' + ea.tb_1 + ') \u2013 ' + b.qj().wb_1 + ' (' + eb.tb_1 + ')';
  return ea.ub(eb) || eb.ub(ea) ? new Criterion('Ng\u0169 h\xE0nh b\u1EA3n m\u1EC7nh', Verdict_TOT_getInstance(), text + ': t\u01B0\u01A1ng sinh, h\u1ED7 tr\u1EE3 nhau.') : ea.equals(eb) ? new Criterion('Ng\u0169 h\xE0nh b\u1EA3n m\u1EC7nh', Verdict_BINH_getInstance(), text + ': c\xF9ng h\xE0nh, b\xECnh h\xF2a.') : new Criterion('Ng\u0169 h\xE0nh b\u1EA3n m\u1EC7nh', Verdict_XAU_getInstance(), text + ': t\u01B0\u01A1ng kh\u1EAFc theo ng\u0169 h\xE0nh; t\xEDnh c\xE1ch kh\xE1c nhau, c\u1EA7n nh\u01B0\u1EDDng nh\u1ECBn v\xE0 l\u1EAFng nghe.');
};
protoOf(Compatibility).ql = function (a, b) {
  var text = CanChi_getInstance().r9_1.k(a.sm()) + ' \u2013 ' + CanChi_getInstance().r9_1.k(b.sm());
  var ea = this.kk_1.k(a.sm());
  var eb = this.kk_1.k(b.sm());
  return CanChi_getInstance().va(a.sm() - b.sm() | 0, 10) === 5 ? new Criterion('Thi\xEAn can', Verdict_TOT_getInstance(), text + ': thi\xEAn can h\u1EE3p.') : CanChi_getInstance().bc(a.sm()) === CanChi_getInstance().bc(b.sm()) && (ea.vb(eb) || eb.vb(ea)) ? new Criterion('Thi\xEAn can', Verdict_XAU_getInstance(), text + ': thi\xEAn can xung; d\u1EC5 kh\xE1c quan \u0111i\u1EC3m, n\xEAn b\xE0n b\u1EA1c nh\u1EB9 nh\xE0ng.') : new Criterion('Thi\xEAn can', Verdict_BINH_getInstance(), text + ': kh\xF4ng h\u1EE3p kh\xF4ng kh\u1EAFc.');
};
protoOf(Compatibility).sl = function (a, b) {
  var pair = setOf_0([a.tm(), b.tm()]);
  var text = CanChi_getInstance().s9_1.k(a.tm()) + ' \u2013 ' + CanChi_getInstance().s9_1.k(b.tm());
  return !(a.tm() === b.tm()) && (a.tm() % 4 | 0) === (b.tm() % 4 | 0) ? new Criterion('\u0110\u1ECBa chi', Verdict_TOT_getInstance(), text + ': tam h\u1EE3p.') : this.lk_1.f1(pair) ? new Criterion('\u0110\u1ECBa chi', Verdict_TOT_getInstance(), text + ': l\u1EE5c h\u1EE3p.') : this.mk_1.f1(pair) ? new Criterion('\u0110\u1ECBa chi', Verdict_XAU_getInstance(), text + ': l\u1EE5c xung; hai ng\u01B0\u1EDDi kh\xE1c nh\u1ECBp s\u1ED1ng, c\u1EA7n d\xE0nh th\u1EDDi gian hi\u1EC3u nhau.') : this.nk_1.f1(pair) ? new Criterion('\u0110\u1ECBa chi', Verdict_XAU_getInstance(), text + ': l\u1EE5c h\u1EA1i; d\u1EC5 hi\u1EC3u l\u1EA7m v\u1EB7t, n\xEAn n\xF3i r\xF5 v\u1EDBi nhau.') : new Criterion('\u0110\u1ECBa chi', Verdict_BINH_getInstance(), text + ': b\xECnh th\u01B0\u1EDDng.');
};
protoOf(Compatibility).en = function (a, b) {
  var ka = BatTrach_getInstance().gm(a.ol_1, a.pl_1);
  var kb = BatTrach_getInstance().gm(b.ol_1, b.pl_1);
  var _destruct__k2r9zo = BatTrach_getInstance().cn(ka, kb);
  var star = _destruct__k2r9zo.f7();
  var good = _destruct__k2r9zo.g7();
  var text = ka.bm_1 + ' \u2013 ' + kb.bm_1 + ': ' + star;
  return new Criterion('Cung phi B\xE1t Tr\u1EA1ch', good ? Verdict_TOT_getInstance() : Verdict_XAU_getInstance(), good ? text + ', h\u01B0\u1EDBng t\u1ED1t cho nhau.' : text + ', ch\u01B0a thu\u1EADn; c\xF3 th\u1EC3 ch\u1ECDn h\u01B0\u1EDBng nh\xE0 theo ng\u01B0\u1EDDi tr\u1EE5 c\u1ED9t \u0111\u1EC3 dung h\xF2a.');
};
protoOf(Compatibility).ok = function (a, b) {
  var criteria = listOf_0([this.dn(a, b), this.ql(a, b), this.sl(a, b), this.en(a, b)]);
  // Inline function 'kotlin.collections.sumOf' call
  var sum = 0;
  var tmp0_iterator = criteria.g();
  while (tmp0_iterator.h()) {
    var element = tmp0_iterator.i();
    var tmp = sum;
    // Inline function 'com.tuvi.core.Compatibility.compare.<anonymous>' call
    sum = tmp + element.bj_1.zi_1 | 0;
  }
  var score = sum;
  var max = imul_0(criteria.j(), 2);
  var summary = score >= 7 ? 'R\u1EA5t h\u1EE3p: hai tu\u1ED5i b\u1ED5 tr\u1EE3 t\u1ED1t cho nhau.' : score >= 5 ? 'Kh\xE1 h\u1EE3p: c\xF3 nhi\u1EC1u \u0111i\u1EC3m thu\u1EADn, v\xE0i \u0111i\u1EC3m c\u1EA7n dung h\xF2a.' : score >= 3 ? 'Trung b\xECnh: c\u1EA7n th\u1EA5u hi\u1EC3u, nh\u01B0\u1EDDng nh\u1ECBn \u0111\u1EC3 h\xF2a h\u1EE3p.' : 'C\u1EA7n dung h\xF2a theo quan ni\u1EC7m d\xE2n gian; s\u1EF1 h\xF2a h\u1EE3p th\u1EF1c t\u1EBF do c\xE1ch hai ng\u01B0\u1EDDi c\u01B0 x\u1EED v\u1EDBi nhau.';
  return new CompatibilityResult(criteria, score, max, summary);
};
var Compatibility_instance;
function Compatibility_getInstance() {
  if (Compatibility_instance == null)
    new Compatibility();
  return Compatibility_instance;
}
function Verdict_TOT_getInstance() {
  Verdict_initEntries();
  return Verdict_TOT_instance;
}
function Verdict_BINH_getInstance() {
  Verdict_initEntries();
  return Verdict_BINH_instance;
}
function Verdict_XAU_getInstance() {
  Verdict_initEntries();
  return Verdict_XAU_instance;
}
function Kua_KHAM_getInstance() {
  Kua_initEntries();
  return Kua_KHAM_instance;
}
function Kua_KHON_getInstance() {
  Kua_initEntries();
  return Kua_KHON_instance;
}
function Kua_CHAN_getInstance() {
  Kua_initEntries();
  return Kua_CHAN_instance;
}
function Kua_TON_getInstance() {
  Kua_initEntries();
  return Kua_TON_instance;
}
function Kua_CAN_getInstance() {
  Kua_initEntries();
  return Kua_CAN_instance;
}
function Kua_DOAI_getInstance() {
  Kua_initEntries();
  return Kua_DOAI_instance;
}
function Kua_CAN_SON_getInstance() {
  Kua_initEntries();
  return Kua_CAN_SON_instance;
}
function Kua_LY_getInstance() {
  Kua_initEntries();
  return Kua_LY_instance;
}
function GoodDay(info, score, reasons) {
  this.fn_1 = info;
  this.gn_1 = score;
  this.hn_1 = reasons;
}
protoOf(GoodDay).toString = function () {
  return 'GoodDay(info=' + this.fn_1.toString() + ', score=' + this.gn_1 + ', reasons=' + toString_1(this.hn_1) + ')';
};
protoOf(GoodDay).hashCode = function () {
  var result = this.fn_1.hashCode();
  result = imul_0(result, 31) + this.gn_1 | 0;
  result = imul_0(result, 31) + hashCode(this.hn_1) | 0;
  return result;
};
protoOf(GoodDay).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof GoodDay))
    return false;
  var tmp0_other_with_cast = other instanceof GoodDay ? other : THROW_CCE();
  if (!this.fn_1.equals(tmp0_other_with_cast.fn_1))
    return false;
  if (!(this.gn_1 === tmp0_other_with_cast.gn_1))
    return false;
  if (!equals(this.hn_1, tmp0_other_with_cast.hn_1))
    return false;
  return true;
};
function DaySelection() {
  DaySelection_instance = this;
  this.in_1 = setOf_0([3, 7, 13, 18, 22, 27]);
  this.jn_1 = setOf_0([5, 14, 23]);
  this.kn_1 = setOf_0(['Ph\xE1', 'B\u1EBF']);
}
var DaySelection_instance;
function DaySelection_getInstance() {
  if (DaySelection_instance == null)
    new DaySelection();
  return DaySelection_instance;
}
function DayTask(key, label, group, aliases, preferred, avoid, note) {
  note = note === VOID ? null : note;
  this.ln_1 = key;
  this.mn_1 = label;
  this.nn_1 = group;
  this.on_1 = aliases;
  this.pn_1 = preferred;
  this.qn_1 = avoid;
  this.rn_1 = note;
}
protoOf(DayTask).toString = function () {
  return 'DayTask(key=' + this.ln_1 + ', label=' + this.mn_1 + ', group=' + this.nn_1 + ', aliases=' + this.on_1 + ', preferred=' + toString_1(this.pn_1) + ', avoid=' + toString_1(this.qn_1) + ', note=' + this.rn_1 + ')';
};
protoOf(DayTask).hashCode = function () {
  var result = getStringHashCode(this.ln_1);
  result = imul_0(result, 31) + getStringHashCode(this.mn_1) | 0;
  result = imul_0(result, 31) + getStringHashCode(this.nn_1) | 0;
  result = imul_0(result, 31) + getStringHashCode(this.on_1) | 0;
  result = imul_0(result, 31) + hashCode(this.pn_1) | 0;
  result = imul_0(result, 31) + hashCode(this.qn_1) | 0;
  result = imul_0(result, 31) + (this.rn_1 == null ? 0 : getStringHashCode(this.rn_1)) | 0;
  return result;
};
protoOf(DayTask).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof DayTask))
    return false;
  var tmp0_other_with_cast = other instanceof DayTask ? other : THROW_CCE();
  if (!(this.ln_1 === tmp0_other_with_cast.ln_1))
    return false;
  if (!(this.mn_1 === tmp0_other_with_cast.mn_1))
    return false;
  if (!(this.nn_1 === tmp0_other_with_cast.nn_1))
    return false;
  if (!(this.on_1 === tmp0_other_with_cast.on_1))
    return false;
  if (!equals(this.pn_1, tmp0_other_with_cast.pn_1))
    return false;
  if (!equals(this.qn_1, tmp0_other_with_cast.qn_1))
    return false;
  if (!(this.rn_1 == tmp0_other_with_cast.rn_1))
    return false;
  return true;
};
function sam$kotlin_Comparator$0(function_0) {
  this.sn_1 = function_0;
}
protoOf(sam$kotlin_Comparator$0).tn = function (a, b) {
  return this.sn_1(a, b);
};
protoOf(sam$kotlin_Comparator$0).compare = function (a, b) {
  return this.tn(a, b);
};
protoOf(sam$kotlin_Comparator$0).e2 = function () {
  return this.sn_1;
};
protoOf(sam$kotlin_Comparator$0).equals = function (other) {
  var tmp;
  if (!(other == null) ? isInterface(other, Comparator) : false) {
    var tmp_0;
    if (!(other == null) ? isInterface(other, FunctionAdapter) : false) {
      tmp_0 = equals(this.e2(), other.e2());
    } else {
      tmp_0 = false;
    }
    tmp = tmp_0;
  } else {
    tmp = false;
  }
  return tmp;
};
protoOf(sam$kotlin_Comparator$0).hashCode = function () {
  return hashCode(this.e2());
};
function DayTasks$goodDays$lambda(a, b) {
  // Inline function 'kotlin.comparisons.compareValuesBy' call
  // Inline function 'com.tuvi.core.DayTasks.goodDays.<anonymous>' call
  var tmp = b.gn_1;
  // Inline function 'com.tuvi.core.DayTasks.goodDays.<anonymous>' call
  var tmp$ret$1 = a.gn_1;
  return compareValues(tmp, tmp$ret$1);
}
function DayTasks$goodDays$lambda_0($this) {
  return function (a, b) {
    var previousCompare = $this.compare(a, b);
    var tmp;
    if (!(previousCompare === 0)) {
      tmp = previousCompare;
    } else {
      // Inline function 'kotlin.comparisons.compareValuesBy' call
      // Inline function 'com.tuvi.core.DayTasks.goodDays.<anonymous>' call
      var tmp_0 = a.fn_1.x9_1.bb_1;
      // Inline function 'com.tuvi.core.DayTasks.goodDays.<anonymous>' call
      var tmp$ret$1 = b.fn_1.x9_1.bb_1;
      tmp = compareValues(tmp_0, tmp$ret$1);
    }
    return tmp;
  };
}
function DayTasks$listJson$lambda(t) {
  var tmp = '{"key":' + ChartJson_instance.y8(t.ln_1) + ',"label":' + ChartJson_instance.y8(t.mn_1) + ',"group":' + ChartJson_instance.y8(t.nn_1) + ',"aliases":' + ChartJson_instance.y8(t.on_1);
  var tmp0_safe_receiver = t.rn_1;
  var tmp_0;
  if (tmp0_safe_receiver == null) {
    tmp_0 = null;
  } else {
    // Inline function 'kotlin.let' call
    // Inline function 'kotlin.contracts.contract' call
    // Inline function 'com.tuvi.core.DayTasks.listJson.<anonymous>.<anonymous>' call
    tmp_0 = ',"note":' + ChartJson_instance.y8(tmp0_safe_receiver);
  }
  var tmp1_elvis_lhs = tmp_0;
  return tmp + (tmp1_elvis_lhs == null ? '' : tmp1_elvis_lhs) + '}';
}
function DayTasks() {
  DayTasks_instance = this;
  this.un_1 = listOf_0([new DayTask('cuoi-hoi', 'C\u01B0\u1EDBi h\u1ECFi', 'gia \u0111\xECnh', 'ket hon, thanh hon, dam cuoi, cuoi xin', setOf_0(['\u0110\u1ECBnh', 'Th\xE0nh', 'Khai']), emptySet(), null), new DayTask('an-hoi', '\u0102n h\u1ECFi', 'gia \u0111\xECnh', 'dam hoi, le hoi, dinh hon', setOf_0(['\u0110\u1ECBnh', 'Th\xE0nh', 'Khai', 'M\xE3n']), emptySet(), null), new DayTask('dam-ngo', 'D\u1EA1m ng\xF5', 'gia \u0111\xECnh', 'cham ngo, dam ngo, le cham ngo', setOf_0(['\u0110\u1ECBnh', 'Th\xE0nh', 'Khai', 'M\xE3n']), emptySet(), null), new DayTask('dang-ky-ket-hon', '\u0110\u0103ng k\xFD k\u1EBFt h\xF4n', 'gia \u0111\xECnh', 'dang ky ket hon, lam giay ket hon', setOf_0(['\u0110\u1ECBnh', 'Th\xE0nh', 'Khai']), emptySet(), null), new DayTask('don-dau', '\u0110\xF3n d\xE2u', 'gia \u0111\xECnh', 'ruoc dau, don dau', setOf_0(['\u0110\u1ECBnh', 'Th\xE0nh', 'Khai']), emptySet(), null), new DayTask('nhap-trach', 'Nh\u1EADp tr\u1EA1ch', 'nh\xE0 c\u1EEDa', 've nha moi, vao nha moi, nhap trach, chuy\u1EC3n nh\xE0, chuyen nha, d\u1ECDn nh\xE0, don nha', setOf_0(['\u0110\u1ECBnh', 'Th\xE0nh', 'Khai', 'M\xE3n']), emptySet(), null), new DayTask('dong-tho', '\u0110\u1ED9ng th\u1ED5', 'nh\xE0 c\u1EEDa', 'khoi cong, dao mong, dong tho', setOf_0(['\u0110\u1ECBnh', 'Ch\u1EA5p', 'Th\xE0nh', 'B\xECnh']), setOf_0(['Ki\u1EBFn', 'Khai']), null), new DayTask('do-mai', '\u0110\u1ED5 m\xE1i', 'nh\xE0 c\u1EEDa', 'cat noc, do tran, do mai', setOf_0(['\u0110\u1ECBnh', 'Ch\u1EA5p', 'Th\xE0nh']), setOf('Ki\u1EBFn'), null), new DayTask('sua-nha', 'S\u1EEDa nh\xE0', 'nh\xE0 c\u1EEDa', 'cai tao nha, tu sua, sua nha', setOf_0(['B\xECnh', 'Th\xE0nh', 'Tr\u1EEB']), emptySet(), null), new DayTask('son-nha', 'S\u01A1n nh\xE0', 'nh\xE0 c\u1EEDa', 'quet son, trang tri nha, son nha', setOf_0(['B\xECnh', 'Th\xE0nh', 'Tr\u1EEB']), emptySet(), null), new DayTask('lap-cua', 'L\u1EAFp c\u1EEDa', 'nh\xE0 c\u1EEDa', 'lap cua, thay cua, dong cua', setOf_0(['\u0110\u1ECBnh', 'Ch\u1EA5p', 'Th\xE0nh']), emptySet(), null), new DayTask('mua-nha', 'Mua nh\xE0', 'nh\xE0 c\u1EEDa', 'mua bat dong san, mua can ho', setOf_0(['\u0110\u1ECBnh', 'Th\xE0nh', 'Thu', 'M\xE3n']), emptySet(), null), new DayTask('mua-dat', 'Mua \u0111\u1EA5t', 'nh\xE0 c\u1EEDa', 'mua dat, giao dich dat, mua nen', setOf_0(['\u0110\u1ECBnh', 'Th\xE0nh', 'Thu', 'M\xE3n']), emptySet(), null), new DayTask('khai-truong', 'Khai tr\u01B0\u01A1ng', 'l\xE0m \u0103n', 'mo hang, mo cua hang, khai truong', setOf_0(['M\xE3n', 'Th\xE0nh', 'Khai']), emptySet(), null), new DayTask('mo-cong-ty', 'M\u1EDF c\xF4ng ty', 'l\xE0m \u0103n', 'thanh lap cong ty, mo doanh nghiep', setOf_0(['M\xE3n', 'Th\xE0nh', 'Khai']), emptySet(), null), new DayTask('ky-hop-dong', 'K\xFD h\u1EE3p \u0111\u1ED3ng', 'l\xE0m \u0103n', 'ky ket, ky hop dong, hop tac', setOf_0(['\u0110\u1ECBnh', 'Ch\u1EA5p', 'Th\xE0nh', 'Khai']), emptySet(), null), new DayTask('nhan-viec', 'Nh\u1EADn vi\u1EC7c', 'l\xE0m \u0103n', 'di lam ngay dau, nham chuc, nhan viec', setOf_0(['Ki\u1EBFn', '\u0110\u1ECBnh', 'Th\xE0nh', 'Khai']), emptySet(), null), new DayTask('giao-dich-lon', 'Giao d\u1ECBch l\u1EDBn', 'l\xE0m \u0103n', 'mua ban lon, giao dich lon', setOf_0(['\u0110\u1ECBnh', 'Ch\u1EA5p', 'Th\xE0nh', 'Khai']), emptySet(), null), new DayTask('thu-no', 'Thu n\u1EE3', 'l\xE0m \u0103n', 'doi no, thu hoi no, thu no', setOf_0(['Thu', 'Ch\u1EA5p', 'Th\xE0nh']), emptySet(), null), new DayTask('mo-kho', 'M\u1EDF kho', 'l\xE0m \u0103n', 'nhap kho, mo kho, khai kho', setOf_0(['M\xE3n', 'Thu', 'Th\xE0nh', 'Khai']), emptySet(), null), new DayTask('xuat-hanh', 'Xu\u1EA5t h\xE0nh', '\u0111i l\u1EA1i', 'di xa, khoi hanh, xuat hanh', setOf_0(['Ki\u1EBFn', 'Tr\u1EEB', 'Th\xE0nh', 'Khai']), setOf_0(['Ch\u1EA5p', 'Nguy']), null), new DayTask('du-lich', 'Du l\u1ECBch', '\u0111i l\u1EA1i', 'di choi, tham quan, du lich', setOf_0(['Ki\u1EBFn', 'Tr\u1EEB', 'Th\xE0nh', 'Khai']), setOf_0(['Ch\u1EA5p', 'Nguy']), null), new DayTask('mua-xe', 'Mua xe', '\u0111i l\u1EA1i', 'nhan xe, lay xe, mua xe', setOf_0(['\u0110\u1ECBnh', 'Th\xE0nh', 'Khai', 'M\xE3n']), emptySet(), null), new DayTask('nhan-xe', 'Nh\u1EADn xe', '\u0111i l\u1EA1i', 'lay xe moi, ban giao xe, nhan xe', setOf_0(['\u0110\u1ECBnh', 'Th\xE0nh', 'Khai', 'M\xE3n']), emptySet(), null), new DayTask('di-hoc-xa', '\u0110i h\u1ECDc xa', '\u0111i l\u1EA1i', 'du hoc, nhap hoc xa, di hoc xa', setOf_0(['Ki\u1EBFn', 'Th\xE0nh', 'Khai']), setOf_0(['Ch\u1EA5p', 'Nguy']), null), new DayTask('cung-gio', 'C\xFAng gi\u1ED7', 't\xE2m linh', 'le gio, cung gio, tuong niem', emptySet(), emptySet(), 'Ng\xE0y gi\u1ED7 c\u1ED1 \u0111\u1ECBnh theo \xE2m l\u1ECBch h\u1EB1ng n\u0103m; xem S\u1ED5 ng\xE0y gi\u1ED7.'), new DayTask('cung-ram', 'C\xFAng r\u1EB1m', 't\xE2m linh', 'le ram, cung ram, ngay ram', emptySet(), emptySet(), 'C\xFAng r\u1EB1m v\xE0o ng\xE0y 15 \xE2m l\u1ECBch h\u1EB1ng th\xE1ng (c\xF3 n\u01A1i c\xFAng ng\xE0y 14).'), new DayTask('cung-mung-mot', 'C\xFAng m\xF9ng 1', 't\xE2m linh', 'cung mung mot, le soc, cung dau thang', emptySet(), emptySet(), 'C\xFAng m\xF9ng 1 v\xE0o ng\xE0y \u0111\u1EA7u th\xE1ng \xE2m l\u1ECBch (c\xF3 n\u01A1i c\xFAng chi\u1EC1u cu\u1ED1i th\xE1ng).'), new DayTask('ta-mo', 'T\u1EA3o m\u1ED9', 't\xE2m linh', 'tham mo, don mo, tao mo', setOf_0(['Tr\u1EEB', 'B\xECnh', 'Th\xE0nh']), emptySet(), null), new DayTask('an-tang', 'An t\xE1ng', 't\xE2m linh', 'mai tang, ha huyet, an tang', setOf_0(['\u0110\u1ECBnh', 'Ch\u1EA5p', 'Th\xE0nh']), setOf_0(['Ki\u1EBFn', 'Khai', 'Thu']), null), new DayTask('cai-tang', 'C\u1EA3i t\xE1ng', 't\xE2m linh', 'boc mo, sang cat, cai tang', setOf_0(['\u0110\u1ECBnh', 'Ch\u1EA5p', 'Th\xE0nh', 'Tr\u1EEB']), setOf_0(['Ki\u1EBFn', 'Khai', 'Thu']), null), new DayTask('kham-benh', 'Kh\xE1m b\u1EC7nh', 's\u1EE9c kh\u1ECFe', 'di kham, kham suc khoe, kham benh', emptySet(), emptySet(), 'Vi\u1EC7c s\u1EE9c kh\u1ECFe n\xEAn l\xE0m khi c\u1EA7n, theo h\u1EB9n v\xE0 ch\u1EC9 \u0111\u1ECBnh c\u1EE7a b\xE1c s\u0129; kh\xF4ng ch\u1EDD ng\xE0y \u0111\u1EB9p.'), new DayTask('phau-thuat', 'Ph\u1EABu thu\u1EADt', 's\u1EE9c kh\u1ECFe', 'mo, phau thuat, dieu tri ngoai khoa', emptySet(), emptySet(), 'Th\u1EDDi \u0111i\u1EC3m ph\u1EABu thu\u1EADt do b\xE1c s\u0129 quy\u1EBFt \u0111\u1ECBnh theo t\xECnh tr\u1EA1ng s\u1EE9c kh\u1ECFe; kh\xF4ng ch\u1ECDn theo l\u1ECBch.'), new DayTask('tiem-chung', 'Ti\xEAm ch\u1EE7ng', 's\u1EE9c kh\u1ECFe', 'tiem vac xin, tiem phong, tiem chung', emptySet(), emptySet(), 'Ti\xEAm ch\u1EE7ng theo l\u1ECBch c\u1EE7a c\u01A1 s\u1EDF y t\u1EBF; kh\xF4ng ch\u1EDD ng\xE0y \u0111\u1EB9p.'), new DayTask('sinh-con', 'Sinh con', 's\u1EE9c kh\u1ECFe', 'sinh em be, sinh no, sinh con', emptySet(), emptySet(), 'Th\u1EDDi \u0111i\u1EC3m sinh do b\xE1c s\u0129 quy\u1EBFt \u0111\u1ECBnh \u0111\u1EC3 an to\xE0n cho m\u1EB9 v\xE0 b\xE9.'), new DayTask('day-thang', '\u0110\u1EA7y th\xE1ng', 'gia \u0111\xECnh', 'le day thang, mung day thang, day thang', setOf_0(['\u0110\u1ECBnh', 'Th\xE0nh', 'Khai', 'M\xE3n']), emptySet(), null), new DayTask('thoi-noi', 'Th\xF4i n\xF4i', 'gia \u0111\xECnh', 'le thoi noi, sinh nhat mot tuoi', setOf_0(['\u0110\u1ECBnh', 'Th\xE0nh', 'Khai', 'M\xE3n']), emptySet(), null)]);
}
protoOf(DayTasks).vn = function (key) {
  var tmp$ret$1;
  $l$block: {
    // Inline function 'kotlin.collections.firstOrNull' call
    var tmp0_iterator = this.un_1.g();
    while (tmp0_iterator.h()) {
      var element = tmp0_iterator.i();
      // Inline function 'com.tuvi.core.DayTasks.find.<anonymous>' call
      if (element.ln_1 === key) {
        tmp$ret$1 = element;
        break $l$block;
      }
    }
    tmp$ret$1 = null;
  }
  return tmp$ret$1;
};
protoOf(DayTasks).wn = function (task, year, month, birthLunarYear) {
  if (!(task.rn_1 == null))
    return emptyList();
  var tmp;
  if (birthLunarYear == null) {
    tmp = null;
  } else {
    // Inline function 'kotlin.let' call
    // Inline function 'kotlin.contracts.contract' call
    // Inline function 'com.tuvi.core.DayTasks.goodDays.<anonymous>' call
    tmp = CanChi_getInstance().zb(birthLunarYear);
  }
  var ageChi = tmp;
  // Inline function 'kotlin.collections.mapNotNull' call
  // Inline function 'kotlin.collections.mapNotNullTo' call
  var this_0 = numberRangeToNumber(1, Almanac_getInstance().qb(month, year));
  var destination = ArrayList_init_$Create$();
  // Inline function 'kotlin.collections.forEach' call
  var inductionVariable = this_0.v7_1;
  var last = this_0.w7_1;
  if (inductionVariable <= last)
    do {
      var element = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      // Inline function 'kotlin.collections.mapNotNullTo.<anonymous>' call
      var element_0 = element;
      var tmp$ret$2;
      $l$block_2: {
        // Inline function 'com.tuvi.core.DayTasks.goodDays.<anonymous>' call
        var info = Almanac_getInstance().ab(new SolarDate(element_0, month, year));
        if (!info.fa_1) {
          tmp$ret$2 = null;
          break $l$block_2;
        }
        if (DaySelection_getInstance().in_1.f1(info.y9_1.ib_1) || DaySelection_getInstance().jn_1.f1(info.y9_1.ib_1)) {
          tmp$ret$2 = null;
          break $l$block_2;
        }
        if (info.ka_1 === 'Ph\xE1' || info.ka_1 === 'B\u1EBF' || task.qn_1.f1(info.ka_1)) {
          tmp$ret$2 = null;
          break $l$block_2;
        }
        if (!(ageChi == null) && CanChi_getInstance().mb(info.la_1 - ageChi | 0) === 6) {
          tmp$ret$2 = null;
          break $l$block_2;
        }
        var reasons = mutableListOf(['Ho\xE0ng \u0111\u1EA1o (' + info.ga_1 + ')']);
        var score = 1;
        if (task.pn_1.f1(info.ka_1)) {
          score = score + 2 | 0;
          // Inline function 'kotlin.collections.plusAssign' call
          // Inline function 'kotlin.text.lowercase' call
          // Inline function 'kotlin.js.asDynamic' call
          var tmp$ret$4 = task.mn_1.toLowerCase();
          var element_1 = 'Tr\u1EF1c ' + info.ka_1 + ' h\u1EE3p vi\u1EC7c ' + tmp$ret$4;
          reasons.e(element_1);
        } else {
          // Inline function 'kotlin.collections.plusAssign' call
          var element_2 = 'Tr\u1EF1c ' + info.ka_1;
          reasons.e(element_2);
        }
        if (!(ageChi == null)) {
          if ((info.la_1 % 4 | 0) === (ageChi % 4 | 0) && !(info.la_1 === ageChi)) {
            score = score + 1 | 0;
            // Inline function 'kotlin.collections.plusAssign' call
            var element_3 = 'Ng\xE0y tam h\u1EE3p v\u1EDBi tu\u1ED5i';
            reasons.e(element_3);
          } else {
            // Inline function 'kotlin.collections.plusAssign' call
            var element_4 = 'Kh\xF4ng xung tu\u1ED5i';
            reasons.e(element_4);
          }
        }
        tmp$ret$2 = new GoodDay(info, score, reasons);
      }
      var tmp0_safe_receiver = tmp$ret$2;
      if (tmp0_safe_receiver == null)
        null;
      else {
        // Inline function 'kotlin.let' call
        // Inline function 'kotlin.contracts.contract' call
        destination.e(tmp0_safe_receiver);
      }
    }
     while (!(element === last));
  var tmp_0 = destination;
  // Inline function 'kotlin.comparisons.thenBy' call
  // Inline function 'kotlin.comparisons.compareByDescending' call
  var tmp_1 = DayTasks$goodDays$lambda;
  var this_1 = new sam$kotlin_Comparator$0(tmp_1);
  var tmp_2 = DayTasks$goodDays$lambda_0(this_1);
  var tmp$ret$9 = new sam$kotlin_Comparator$0(tmp_2);
  return sortedWith(tmp_0, tmp$ret$9);
};
protoOf(DayTasks).xn = function () {
  return joinToString_0(this.un_1, ',', '[', ']', VOID, VOID, DayTasks$listJson$lambda);
};
protoOf(DayTasks).yn = function (key, year, month, birthYear) {
  var tmp0_elvis_lhs = this.vn(key);
  var tmp;
  if (tmp0_elvis_lhs == null) {
    return '{"error":"Kh\xF4ng c\xF3 vi\u1EC7c n\xE0y"}';
  } else {
    tmp = tmp0_elvis_lhs;
  }
  var t = tmp;
  if (!(1901 <= year ? year <= 2099 : false) || !(1 <= month ? month <= 12 : false))
    return '{"error":"Th\xE1ng kh\xF4ng h\u1EE3p l\u1EC7"}';
  var by = (1901 <= birthYear ? birthYear <= 2099 : false) ? birthYear : null;
  var days = this.wn(t, year, month, by);
  // Inline function 'kotlin.text.buildString' call
  // Inline function 'kotlin.contracts.contract' call
  // Inline function 'kotlin.apply' call
  var this_0 = StringBuilder_init_$Create$_0();
  // Inline function 'kotlin.contracts.contract' call
  // Inline function 'com.tuvi.core.DayTasks.json.<anonymous>' call
  this_0.m5('{"key":').m5(ChartJson_instance.y8(t.ln_1)).m5(',"label":').m5(ChartJson_instance.y8(t.mn_1));
  var tmp0_safe_receiver = t.rn_1;
  if (tmp0_safe_receiver == null)
    null;
  else {
    // Inline function 'kotlin.let' call
    // Inline function 'kotlin.contracts.contract' call
    // Inline function 'com.tuvi.core.DayTasks.json.<anonymous>.<anonymous>' call
    this_0.m5(',"note":').m5(ChartJson_instance.y8(tmp0_safe_receiver));
  }
  this_0.m5(',"days":[');
  // Inline function 'kotlin.collections.forEachIndexed' call
  var index = 0;
  var tmp0_iterator = days.g();
  while (tmp0_iterator.h()) {
    var item = tmp0_iterator.i();
    // Inline function 'com.tuvi.core.DayTasks.json.<anonymous>.<anonymous>' call
    var tmp1 = index;
    index = tmp1 + 1 | 0;
    if (checkIndexOverflow(tmp1) > 0) {
      this_0.n5(_Char___init__impl__6a9atx(44));
    }
    var s = item.fn_1.x9_1;
    var l = item.fn_1.y9_1;
    this_0.m5('{"d":').e6(s.bb_1).m5(',"m":').e6(s.cb_1).m5(',"y":').e6(s.db_1);
    this_0.m5(',"ld":').e6(l.ib_1).m5(',"lm":').e6(l.jb_1).m5(',"score":').e6(item.gn_1);
    this_0.m5(',"truc":').m5(ChartJson_instance.y8(item.fn_1.ka_1)).m5(',"reasons":[');
    // Inline function 'kotlin.collections.forEachIndexed' call
    var index_0 = 0;
    var tmp0_iterator_0 = item.hn_1.g();
    while (tmp0_iterator_0.h()) {
      var item_0 = tmp0_iterator_0.i();
      // Inline function 'com.tuvi.core.DayTasks.json.<anonymous>.<anonymous>.<anonymous>' call
      var tmp1_0 = index_0;
      index_0 = tmp1_0 + 1 | 0;
      if (checkIndexOverflow(tmp1_0) > 0) {
        this_0.n5(_Char___init__impl__6a9atx(44));
      }
      this_0.m5(ChartJson_instance.y8(item_0));
    }
    this_0.m5(']}');
  }
  this_0.m5(']}');
  return this_0.toString();
};
var DayTasks_instance;
function DayTasks_getInstance() {
  if (DayTasks_instance == null)
    new DayTasks();
  return DayTasks_instance;
}
function g($this, s) {
  switch (s) {
    case 'NAM':
      return Gender_NAM_getInstance();
    case 'NU':
      return Gender_NU_getInstance();
    default:
      return null;
  }
}
function FengShuiJson$dialJson$lambda(it) {
  return ChartJson_instance.y8(it);
}
function FengShuiJson$dialJson$lambda_0(it) {
  return ChartJson_instance.y8(it);
}
function FengShuiJson() {
}
protoOf(FengShuiJson).zn = function () {
  var tmp = FengShuiPlus_getInstance().bo_1;
  var tmp_0 = joinToString_0(tmp, ',', '[', ']', VOID, VOID, FengShuiJson$dialJson$lambda);
  var tmp_1 = FengShuiPlus_getInstance().ao_1;
  return '{"son":' + tmp_0 + ',"dirs":' + joinToString_0(tmp_1, ',', '[', ']', VOID, VOID, FengShuiJson$dialJson$lambda_0) + '}';
};
protoOf(FengShuiJson).eo = function (birthLunarYear, gender) {
  var tmp0_elvis_lhs = g(this, gender);
  var tmp;
  if (tmp0_elvis_lhs == null) {
    return '{"error":"Gi\u1EDBi t\xEDnh kh\xF4ng h\u1EE3p l\u1EC7"}';
  } else {
    tmp = tmp0_elvis_lhs;
  }
  var gd = tmp;
  if (!(1901 <= birthLunarYear ? birthLunarYear <= 2099 : false))
    return '{"error":"N\u0103m sinh kh\xF4ng h\u1EE3p l\u1EC7"}';
  var k = BatTrach_getInstance().gm(birthLunarYear, gd);
  // Inline function 'kotlin.text.buildString' call
  // Inline function 'kotlin.contracts.contract' call
  // Inline function 'kotlin.apply' call
  var this_0 = StringBuilder_init_$Create$_0();
  // Inline function 'kotlin.contracts.contract' call
  // Inline function 'com.tuvi.core.FengShuiJson.personJson.<anonymous>' call
  this_0.m5('{"kua":').m5(ChartJson_instance.y8(k.bm_1)).m5(',"group":').m5(ChartJson_instance.y8(k.wm()));
  this_0.m5(',"element":').m5(ChartJson_instance.y8(k.dm_1.tb_1)).m5(',"dirs":[');
  // Inline function 'kotlin.collections.forEachIndexed' call
  var index = 0;
  var tmp0_iterator = BatTrach_getInstance().bn(k).g();
  while (tmp0_iterator.h()) {
    var item = tmp0_iterator.i();
    // Inline function 'com.tuvi.core.FengShuiJson.personJson.<anonymous>.<anonymous>' call
    var tmp1 = index;
    index = tmp1 + 1 | 0;
    if (checkIndexOverflow(tmp1) > 0) {
      this_0.n5(_Char___init__impl__6a9atx(44));
    }
    this_0.m5('{"dir":').m5(ChartJson_instance.y8(item.zm_1)).m5(',"angle":').e6(FengShuiPlus_getInstance().fo(item.zm_1));
    this_0.m5(',"star":').m5(ChartJson_instance.y8(item.xm_1)).m5(',"good":').d6(item.ym_1);
    this_0.m5(',"meaning":').m5(ChartJson_instance.y8(item.an_1)).n5(_Char___init__impl__6a9atx(125));
  }
  this_0.m5('],"rooms":[');
  // Inline function 'kotlin.collections.forEachIndexed' call
  var index_0 = 0;
  var tmp0_iterator_0 = FengShuiPlus_getInstance().go(k).g();
  while (tmp0_iterator_0.h()) {
    var item_0 = tmp0_iterator_0.i();
    // Inline function 'com.tuvi.core.FengShuiJson.personJson.<anonymous>.<anonymous>' call
    var tmp1_0 = index_0;
    index_0 = tmp1_0 + 1 | 0;
    if (checkIndexOverflow(tmp1_0) > 0) {
      this_0.n5(_Char___init__impl__6a9atx(44));
    }
    this_0.m5('{"room":').m5(ChartJson_instance.y8(item_0.ho_1)).m5(',"advice":').m5(ChartJson_instance.y8(item_0.io_1)).n5(_Char___init__impl__6a9atx(125));
  }
  this_0.m5(']}');
  return this_0.toString();
};
protoOf(FengShuiJson).jo = function (birthLunarYear, gender, facing) {
  var tmp0_elvis_lhs = g(this, gender);
  var tmp;
  if (tmp0_elvis_lhs == null) {
    return '{"error":"Gi\u1EDBi t\xEDnh kh\xF4ng h\u1EE3p l\u1EC7"}';
  } else {
    tmp = tmp0_elvis_lhs;
  }
  var gd = tmp;
  if (!(1901 <= birthLunarYear ? birthLunarYear <= 2099 : false))
    return '{"error":"N\u0103m sinh kh\xF4ng h\u1EE3p l\u1EC7"}';
  if (!FengShuiPlus_getInstance().ao_1.f1(facing))
    return '{"error":"H\u01B0\u1EDBng kh\xF4ng h\u1EE3p l\u1EC7"}';
  var h = FengShuiPlus_getInstance().ko(BatTrach_getInstance().gm(birthLunarYear, gd), facing);
  return '{"facing":' + ChartJson_instance.y8(h.lo_1) + ',"sitting":' + ChartJson_instance.y8(h.mo_1) + ',"group":' + ChartJson_instance.y8(h.no_1) + ',"same":' + h.oo_1 + ',"star":' + ChartJson_instance.y8(h.po_1.xm_1) + ',"good":' + h.po_1.ym_1 + ',"summary":' + ChartJson_instance.y8(h.qo_1) + '}';
};
var FengShuiJson_instance;
function FengShuiJson_getInstance() {
  return FengShuiJson_instance;
}
function HouseFit(facing, sitting, houseGroup, sameGroup, facingStar, summary) {
  this.lo_1 = facing;
  this.mo_1 = sitting;
  this.no_1 = houseGroup;
  this.oo_1 = sameGroup;
  this.po_1 = facingStar;
  this.qo_1 = summary;
}
protoOf(HouseFit).toString = function () {
  return 'HouseFit(facing=' + this.lo_1 + ', sitting=' + this.mo_1 + ', houseGroup=' + this.no_1 + ', sameGroup=' + this.oo_1 + ', facingStar=' + this.po_1.toString() + ', summary=' + this.qo_1 + ')';
};
protoOf(HouseFit).hashCode = function () {
  var result = getStringHashCode(this.lo_1);
  result = imul_0(result, 31) + getStringHashCode(this.mo_1) | 0;
  result = imul_0(result, 31) + getStringHashCode(this.no_1) | 0;
  result = imul_0(result, 31) + getBooleanHashCode(this.oo_1) | 0;
  result = imul_0(result, 31) + this.po_1.hashCode() | 0;
  result = imul_0(result, 31) + getStringHashCode(this.qo_1) | 0;
  return result;
};
protoOf(HouseFit).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof HouseFit))
    return false;
  var tmp0_other_with_cast = other instanceof HouseFit ? other : THROW_CCE();
  if (!(this.lo_1 === tmp0_other_with_cast.lo_1))
    return false;
  if (!(this.mo_1 === tmp0_other_with_cast.mo_1))
    return false;
  if (!(this.no_1 === tmp0_other_with_cast.no_1))
    return false;
  if (!(this.oo_1 === tmp0_other_with_cast.oo_1))
    return false;
  if (!this.po_1.equals(tmp0_other_with_cast.po_1))
    return false;
  if (!(this.qo_1 === tmp0_other_with_cast.qo_1))
    return false;
  return true;
};
function RoomAdvice(room, advice) {
  this.ho_1 = room;
  this.io_1 = advice;
}
protoOf(RoomAdvice).toString = function () {
  return 'RoomAdvice(room=' + this.ho_1 + ', advice=' + this.io_1 + ')';
};
protoOf(RoomAdvice).hashCode = function () {
  var result = getStringHashCode(this.ho_1);
  result = imul_0(result, 31) + getStringHashCode(this.io_1) | 0;
  return result;
};
protoOf(RoomAdvice).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof RoomAdvice))
    return false;
  var tmp0_other_with_cast = other instanceof RoomAdvice ? other : THROW_CCE();
  if (!(this.ho_1 === tmp0_other_with_cast.ho_1))
    return false;
  if (!(this.io_1 === tmp0_other_with_cast.io_1))
    return false;
  return true;
};
function rooms$at(d, star) {
  return getValue(d, star).zm_1;
}
function FengShuiPlus() {
  FengShuiPlus_instance = this;
  this.ao_1 = listOf_0(['B\u1EAFc', '\u0110\xF4ng B\u1EAFc', '\u0110\xF4ng', '\u0110\xF4ng Nam', 'Nam', 'T\xE2y Nam', 'T\xE2y', 'T\xE2y B\u1EAFc']);
  this.bo_1 = listOf_0(['T\xFD', 'Qu\xFD', 'S\u1EEDu', 'C\u1EA5n', 'D\u1EA7n', 'Gi\xE1p', 'M\xE3o', '\u1EA4t', 'Th\xECn', 'T\u1ED1n', 'T\u1EF5', 'B\xEDnh', 'Ng\u1ECD', '\u0110inh', 'M\xF9i', 'Kh\xF4n', 'Th\xE2n', 'Canh', 'D\u1EADu', 'T\xE2n', 'Tu\u1EA5t', 'C\xE0n', 'H\u1EE3i', 'Nh\xE2m']);
  this.co_1 = listOf_0([to('Kh\u1EA3m', '\u2635'), to('C\u1EA5n', '\u2636'), to('Ch\u1EA5n', '\u2633'), to('T\u1ED1n', '\u2634'), to('Ly', '\u2632'), to('Kh\xF4n', '\u2637'), to('\u0110o\xE0i', '\u2631'), to('C\xE0n', '\u2630')]);
  this.do_1 = setOf_0(['B\u1EAFc', 'Nam', '\u0110\xF4ng', '\u0110\xF4ng Nam']);
}
protoOf(FengShuiPlus).fo = function (direction) {
  return imul_0(this.ao_1.h1(direction), 45);
};
protoOf(FengShuiPlus).ro = function (direction) {
  return this.ao_1.k((this.ao_1.h1(direction) + 4 | 0) % 8 | 0);
};
protoOf(FengShuiPlus).ko = function (kua, facing) {
  var sitting = this.ro(facing);
  var eastHouse = this.do_1.f1(sitting);
  var tmp$ret$1;
  $l$block: {
    // Inline function 'kotlin.collections.first' call
    var tmp0_iterator = BatTrach_getInstance().bn(kua).g();
    while (tmp0_iterator.h()) {
      var element = tmp0_iterator.i();
      // Inline function 'com.tuvi.core.FengShuiPlus.houseFit.<anonymous>' call
      if (element.zm_1 === facing) {
        tmp$ret$1 = element;
        break $l$block;
      }
    }
    throw NoSuchElementException_init_$Create$_0('Collection contains no element matching the predicate.');
  }
  var star = tmp$ret$1;
  var same = eastHouse === kua.vm();
  var group = eastHouse ? '\u0110\xF4ng t\u1EE9 tr\u1EA1ch' : 'T\xE2y t\u1EE9 tr\u1EA1ch';
  // Inline function 'kotlin.text.trim' call
  // Inline function 'kotlin.text.buildString' call
  // Inline function 'kotlin.contracts.contract' call
  // Inline function 'kotlin.apply' call
  var this_0 = StringBuilder_init_$Create$_0();
  // Inline function 'kotlin.contracts.contract' call
  // Inline function 'com.tuvi.core.FengShuiPlus.houseFit.<anonymous>' call
  this_0.m5('Nh\xE0 h\u01B0\u1EDBng ' + facing + ' (t\u1ECDa ' + sitting + ') thu\u1ED9c ' + group + '; gia ch\u1EE7 ' + kua.wm() + '. ');
  this_0.m5(same ? 'Nh\xE0 h\u1EE3p m\u1EC7nh gia ch\u1EE7. ' : 'Nh\xE0 kh\xE1c nh\xF3m v\u1EDBi m\u1EC7nh gia ch\u1EE7. ');
  this_0.m5('H\u01B0\u1EDBng c\u1EEDa l\xE0 ' + star.xm_1 + ' (' + star.an_1 + ') \u2013 ' + (star.ym_1 ? 'h\u01B0\u1EDBng t\u1ED1t' : 'h\u01B0\u1EDBng x\u1EA5u') + '. ');
  if (!star.ym_1 || !same) {
    this_0.m5('C\xE1ch h\xF3a gi\u1EA3i th\u01B0\u1EDDng d\xF9ng: m\u1EDF c\u1EEDa ph\u1EE5 ho\u1EB7c \u0111\u1EB7t b\xE0n th\u1EDD, gi\u01B0\u1EDDng, b\u1EBFp theo h\u01B0\u1EDBng t\u1ED1t c\u1EE7a gia ch\u1EE7; c\xF3 th\u1EC3 d\xF9ng c\u1EEDa xoay/b\xECnh phong \u0111\u1EC3 \u0111\u1ED5i h\u01B0\u1EDBng \u0111i v\xE0o nh\xE0.');
  }
  var this_1 = this_0.toString();
  var summary = toString_1(trim(isCharSequence(this_1) ? this_1 : THROW_CCE()));
  return new HouseFit(facing, sitting, group, same, star, summary);
};
protoOf(FengShuiPlus).go = function (kua) {
  // Inline function 'kotlin.collections.associateBy' call
  var this_0 = BatTrach_getInstance().bn(kua);
  var capacity = coerceAtLeast(mapCapacity(collectionSizeOrDefault(this_0, 10)), 16);
  // Inline function 'kotlin.collections.associateByTo' call
  var destination = LinkedHashMap_init_$Create$_0(capacity);
  var tmp0_iterator = this_0.g();
  while (tmp0_iterator.h()) {
    var element = tmp0_iterator.i();
    // Inline function 'com.tuvi.core.FengShuiPlus.rooms.<anonymous>' call
    var tmp$ret$0 = element.xm_1;
    destination.z2(tmp$ret$0, element);
  }
  var d = destination;
  return listOf_0([new RoomAdvice('C\u1EEDa ch\xEDnh', 'N\xEAn m\u1EDF v\u1EC1 h\u01B0\u1EDBng ' + rooms$at(d, 'Sinh Kh\xED') + ' (Sinh Kh\xED) ho\u1EB7c ' + rooms$at(d, 'Thi\xEAn Y') + ' (Thi\xEAn Y), ' + rooms$at(d, 'Di\xEAn Ni\xEAn') + ' (Di\xEAn Ni\xEAn).'), new RoomAdvice('B\u1EBFp', 'Theo nguy\xEAn t\u1EAFc "t\u1ECDa hung h\u01B0\u1EDBng c\xE1t": \u0111\u1EB7t b\u1EBFp \u1EDF ph\xEDa x\u1EA5u nh\u01B0 ' + rooms$at(d, 'Tuy\u1EC7t M\u1EC7nh') + ' ho\u1EB7c ' + rooms$at(d, 'Ng\u0169 Qu\u1EF7') + ', ' + ('mi\u1EC7ng b\u1EBFp (n\xFAm v\u1EB7n) quay v\u1EC1 ' + rooms$at(d, 'Thi\xEAn Y') + ' ho\u1EB7c ' + rooms$at(d, 'Sinh Kh\xED') + '.')), new RoomAdvice('Gi\u01B0\u1EDDng ng\u1EE7', '\u0110\u1EA7u gi\u01B0\u1EDDng quay v\u1EC1 ' + rooms$at(d, 'Thi\xEAn Y') + ' (s\u1EE9c kh\u1ECFe) ho\u1EB7c ' + rooms$at(d, 'Di\xEAn Ni\xEAn') + ' (v\u1EE3 ch\u1ED3ng h\xF2a thu\u1EADn).'), new RoomAdvice('B\xE0n l\xE0m vi\u1EC7c', 'Ng\u1ED3i quay m\u1EB7t v\u1EC1 ' + rooms$at(d, 'Sinh Kh\xED') + ' (c\xF4ng danh, t\xE0i l\u1ED9c) ho\u1EB7c ' + rooms$at(d, 'Ph\u1EE5c V\u1ECB') + ' (t\u1EADp trung, h\u1ECDc h\xE0nh).'), new RoomAdvice('B\xE0n th\u1EDD', 'B\xE0n th\u1EDD quay m\u1EB7t v\u1EC1 ' + rooms$at(d, 'Di\xEAn Ni\xEAn') + ', ' + rooms$at(d, 'Sinh Kh\xED') + ' ho\u1EB7c ' + rooms$at(d, 'Ph\u1EE5c V\u1ECB') + '; \u0111\u1EB7t n\u01A1i y\xEAn t\u0129nh, kh\xF4ng \u0111\u1ED1i di\u1EC7n nh\xE0 v\u1EC7 sinh.'), new RoomAdvice('Nh\xE0 v\u1EC7 sinh, kho', 'N\xEAn \u0111\u1EB7t \u1EDF ph\xEDa x\u1EA5u: ' + rooms$at(d, 'H\u1ECDa H\u1EA1i') + ', ' + rooms$at(d, 'L\u1EE5c S\xE1t') + ' ho\u1EB7c ' + rooms$at(d, 'Tuy\u1EC7t M\u1EC7nh') + '.')]);
};
var FengShuiPlus_instance;
function FengShuiPlus_getInstance() {
  if (FengShuiPlus_instance == null)
    new FengShuiPlus();
  return FengShuiPlus_instance;
}
var Rating_TOT_instance;
var Rating_KHA_instance;
var Rating_TRUNG_BINH_instance;
var Rating_CAN_LUU_Y_instance;
var Rating_entriesInitialized;
function Rating_initEntries() {
  if (Rating_entriesInitialized)
    return Unit_instance;
  Rating_entriesInitialized = true;
  Rating_TOT_instance = new Rating('TOT', 0, 'T\u1ED1t');
  Rating_KHA_instance = new Rating('KHA', 1, 'Kh\xE1');
  Rating_TRUNG_BINH_instance = new Rating('TRUNG_BINH', 2, 'Trung b\xECnh');
  Rating_CAN_LUU_Y_instance = new Rating('CAN_LUU_Y', 3, 'C\u1EA7n l\u01B0u \xFD');
}
function Rating(name, ordinal, label) {
  Enum.call(this, name, ordinal);
  this.jg_1 = label;
}
function PalaceReading(palace, rating, score, focus, paragraphs) {
  this.hf_1 = palace;
  this.if_1 = rating;
  this.jf_1 = score;
  this.kf_1 = focus;
  this.lf_1 = paragraphs;
}
protoOf(PalaceReading).toString = function () {
  return 'PalaceReading(palace=' + this.hf_1.toString() + ', rating=' + this.if_1.toString() + ', score=' + this.jf_1 + ', focus=' + this.kf_1 + ', paragraphs=' + toString_1(this.lf_1) + ')';
};
protoOf(PalaceReading).hashCode = function () {
  var result = this.hf_1.hashCode();
  result = imul_0(result, 31) + this.if_1.hashCode() | 0;
  result = imul_0(result, 31) + this.jf_1 | 0;
  result = imul_0(result, 31) + getStringHashCode(this.kf_1) | 0;
  result = imul_0(result, 31) + hashCode(this.lf_1) | 0;
  return result;
};
protoOf(PalaceReading).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof PalaceReading))
    return false;
  var tmp0_other_with_cast = other instanceof PalaceReading ? other : THROW_CCE();
  if (!this.hf_1.equals(tmp0_other_with_cast.hf_1))
    return false;
  if (!this.if_1.equals(tmp0_other_with_cast.if_1))
    return false;
  if (!(this.jf_1 === tmp0_other_with_cast.jf_1))
    return false;
  if (!(this.kf_1 === tmp0_other_with_cast.kf_1))
    return false;
  if (!equals(this.lf_1, tmp0_other_with_cast.lf_1))
    return false;
  return true;
};
function ReadingSection(title, paragraphs) {
  this.kg_1 = title;
  this.lg_1 = paragraphs;
}
protoOf(ReadingSection).toString = function () {
  return 'ReadingSection(title=' + this.kg_1 + ', paragraphs=' + toString_1(this.lg_1) + ')';
};
protoOf(ReadingSection).hashCode = function () {
  var result = getStringHashCode(this.kg_1);
  result = imul_0(result, 31) + hashCode(this.lg_1) | 0;
  return result;
};
protoOf(ReadingSection).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof ReadingSection))
    return false;
  var tmp0_other_with_cast = other instanceof ReadingSection ? other : THROW_CCE();
  if (!(this.kg_1 === tmp0_other_with_cast.kg_1))
    return false;
  if (!equals(this.lg_1, tmp0_other_with_cast.lg_1))
    return false;
  return true;
};
function MajorText(menhGood, menhBad, good, bad) {
  this.so_1 = menhGood;
  this.to_1 = menhBad;
  this.uo_1 = good;
  this.vo_1 = bad;
}
protoOf(MajorText).toString = function () {
  return 'MajorText(menhGood=' + this.so_1 + ', menhBad=' + this.to_1 + ', good=' + this.uo_1 + ', bad=' + this.vo_1 + ')';
};
protoOf(MajorText).hashCode = function () {
  var result = getStringHashCode(this.so_1);
  result = imul_0(result, 31) + getStringHashCode(this.to_1) | 0;
  result = imul_0(result, 31) + getStringHashCode(this.uo_1) | 0;
  result = imul_0(result, 31) + getStringHashCode(this.vo_1) | 0;
  return result;
};
protoOf(MajorText).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof MajorText))
    return false;
  var tmp0_other_with_cast = other instanceof MajorText ? other : THROW_CCE();
  if (!(this.so_1 === tmp0_other_with_cast.so_1))
    return false;
  if (!(this.to_1 === tmp0_other_with_cast.to_1))
    return false;
  if (!(this.uo_1 === tmp0_other_with_cast.uo_1))
    return false;
  if (!(this.vo_1 === tmp0_other_with_cast.vo_1))
    return false;
  return true;
};
function majorScore($this, star) {
  var tmp0_safe_receiver = star.we_1;
  var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.fg_1;
  return tmp1_elvis_lhs == null ? 0 : tmp1_elvis_lhs;
}
function isGood($this, star) {
  var tmp0_safe_receiver = star.we_1;
  var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.fg_1;
  return (tmp1_elvis_lhs == null ? 0 : tmp1_elvis_lhs) >= 0;
}
function ratingOf($this, score) {
  return score >= 4 ? Rating_TOT_getInstance() : score >= 1 ? Rating_KHA_getInstance() : score >= -1 ? Rating_TRUNG_BINH_getInstance() : Rating_CAN_LUU_Y_getInstance();
}
function starList($this, stars) {
  return joinToString_0(stars, ', ', VOID, VOID, VOID, VOID, Interpretation$starList$lambda);
}
function brief($this, stars) {
  return joinToString_0(stars, '; ', VOID, VOID, VOID, VOID, Interpretation$brief$lambda) + '.';
}
function Interpretation$starList$lambda(it) {
  return it.ve_1;
}
function Interpretation$brief$lambda(it) {
  // Inline function 'kotlin.text.lowercase' call
  // Inline function 'kotlin.js.asDynamic' call
  var tmp$ret$1 = removeSuffix(it.rj().oi_1, '.').toLowerCase();
  return it.ve_1 + ' \u2013 ' + tmp$ret$1;
}
function Interpretation$readPalace$lambda(it) {
  return it.zf();
}
function Interpretation() {
  Interpretation_instance = this;
  this.mf_1 = mapOf([to('M\u1EC7nh', 't\xEDnh c\xE1ch, t\xE0i n\u0103ng v\xE0 \u0111\u01B0\u1EDDng \u0111\u1EDDi n\xF3i chung'), to('Ph\u1EE5 M\u1EABu', 'cha m\u1EB9, quan h\u1EC7 v\u1EDBi b\u1EC1 tr\xEAn, gi\u1EA5y t\u1EDD'), to('Ph\xFAc \u0110\u1EE9c', 'ph\xFAc ph\u1EA7n, \u0111\u1EDDi s\u1ED1ng tinh th\u1EA7n, d\xF2ng h\u1ECD, tu\u1ED5i th\u1ECD'), to('\u0110i\u1EC1n Tr\u1EA1ch', 'nh\xE0 c\u1EEDa, \u0111\u1EA5t \u0111ai, t\xE0i s\u1EA3n c\u1ED1 \u0111\u1ECBnh'), to('Quan L\u1ED9c', 's\u1EF1 nghi\u1EC7p, c\xF4ng vi\u1EC7c, ch\u1EE9c v\u1EE5'), to('N\xF4 B\u1ED9c', 'b\u1EA1n b\xE8, \u0111\u1ED3ng nghi\u1EC7p, c\u1EA5p d\u01B0\u1EDBi'), to('Thi\xEAn Di', 'ra ngo\xE0i x\xE3 h\u1ED9i, \u0111i xa, m\xF4i tr\u01B0\u1EDDng b\xEAn ngo\xE0i'), to('T\u1EADt \xC1ch', 's\u1EE9c kh\u1ECFe, b\u1EC7nh t\u1EADt, tai \xE1ch'), to('T\xE0i B\u1EA1ch', 'ti\u1EC1n b\u1EA1c, c\xE1ch ki\u1EBFm v\xE0 gi\u1EEF ti\u1EC1n'), to('T\u1EED T\u1EE9c', 'con c\xE1i, ng\u01B0\u1EDDi d\u01B0\u1EDBi'), to('Phu Th\xEA', 'v\u1EE3 ch\u1ED3ng, h\xF4n nh\xE2n, t\xECnh c\u1EA3m'), to('Huynh \u0110\u1EC7', 'anh ch\u1ECB em, ng\u01B0\u1EDDi th\xE2n ngang h\xE0ng')]);
  this.nf_1 = mapOf([to('T\u1EED Vi', new MajorText('Ng\u01B0\u1EDDi \u0111\u0129nh \u0111\u1EA1c, t\u1EF1 tr\u1ECDng, c\xF3 uy v\xE0 kh\u1EA3 n\u0103ng l\xE3nh \u0111\u1EA1o; th\u01B0\u1EDDng \u0111\u01B0\u1EE3c ng\u01B0\u1EDDi gi\xFAp \u0111\u1EE1, \u0111\u1EDDi s\u1ED1ng \u1ED5n \u0111\u1ECBnh, c\xF3 \u0111\u1ECBa v\u1ECB.', 'C\xF3 l\xF2ng t\u1EF1 tr\u1ECDng cao nh\u01B0ng uy quy\u1EC1n gi\u1EA3m, d\u1EC5 t\u1EF1 cao; c\u1EA7n c\xF3 T\u1EA3 H\u1EEFu, X\u01B0\u01A1ng Kh\xFAc ph\xF2 t\xE1 m\u1EDBi ph\xE1t huy \u0111\u01B0\u1EE3c.', '\u0111\u01B0\u1EE3c che ch\u1EDF, \u1ED5n \u0111\u1ECBnh, c\xF3 uy t\xEDn', 't\u1ED1t \u1EDF m\u1EE9c v\u1EEBa ph\u1EA3i, c\u1EA7n ng\u01B0\u1EDDi h\u1ED7 tr\u1EE3')), to('Thi\xEAn C\u01A1', new MajorText('Th\xF4ng minh, nhanh nh\u1EA1y, kh\xE9o tay, gi\u1ECFi t\xEDnh to\xE1n v\xE0 m\u01B0u l\u01B0\u1EE3c; h\u1EE3p ngh\u1EC1 k\u1EF9 thu\u1EADt, t\u01B0 v\u1EA5n, ho\u1EA1ch \u0111\u1ECBnh.', 'Hay lo ngh\u0129, thi\u1EBFu ki\xEAn \u0111\u1ECBnh, d\u1EC5 thay \u0111\u1ED5i; m\u01B0u nhi\u1EC1u m\xE0 th\xE0nh \xEDt, n\xEAn h\u1ECDc v\u1EEFng m\u1ED9t ngh\u1EC1 chuy\xEAn m\xF4n.', 'linh ho\u1EA1t, kh\xE9o xoay x\u1EDF, nhi\u1EC1u s\xE1ng ki\u1EBFn', 'hay thay \u0111\u1ED5i, thi\u1EBFu \u1ED5n \u0111\u1ECBnh, lo ngh\u0129 nhi\u1EC1u')), to('Th\xE1i D\u01B0\u01A1ng', new MajorText('C\u1EDFi m\u1EDF, r\u1ED9ng l\u01B0\u1EE3ng, nhi\u1EC7t t\xECnh, th\xEDch gi\xFAp ng\u01B0\u1EDDi; c\xF3 danh ti\u1EBFng, d\u1EC5 th\u0103ng ti\u1EBFn, h\u1EE3p qu\u1EA3n l\xFD, gi\xE1o d\u1EE5c, c\xF4ng vi\u1EC7c nh\xE0 n\u01B0\u1EDBc.', 'V\u1EA5t v\u1EA3, n\xF3ng n\u1EA3y, d\u1EC5 b\u1ECB th\u1ECB phi v\xE0 hao t\u1ED5n; n\xEAn gi\u1EEF g\xECn m\u1EAFt, \u0111\u1EA7u, huy\u1EBFt \xE1p; quan h\u1EC7 v\u1EDBi cha ho\u1EB7c ng\u01B0\u1EDDi th\xE2n nam d\u1EC5 tr\u1EAFc tr\u1EDF.', 's\xE1ng s\u1EE7a, c\xF3 danh ti\u1EBFng, \u0111\u01B0\u1EE3c qu\xFD nh\xE2n nam gi\xFAp \u0111\u1EE1', 'v\u1EA5t v\u1EA3, hao t\u1ED5n, d\u1EC5 b\u1ECB th\u1ECB phi')), to('V\u0169 Kh\xFAc', new MajorText('C\u01B0\u01A1ng ngh\u1ECB, quy\u1EBFt \u0111o\xE1n, th\u1EF1c t\u1EBF; gi\u1ECFi kinh doanh, t\xE0i ch\xEDnh, c\xF3 t\xE0i ki\u1EBFm ti\u1EC1n v\xE0 gi\u1EEF c\u1EE7a.', 'C\u1EE9ng nh\u1EAFc, c\xF4 \u0111\u1ED9c, ti\u1EC1n b\u1EA1c th\u0103ng tr\u1EA7m, l\xE0m nhi\u1EC1u h\u01B0\u1EDFng \xEDt; n\xEAn l\xE0m k\u1EF9 thu\u1EADt ho\u1EB7c bu\xF4n b\xE1n nh\u1ECF, ch\u1EAFc ch\u1EAFn.', 't\xE0i ch\xEDnh v\u1EEFng v\xE0ng, th\u1EF1c t\u1EBF, quy\u1EBFt \u0111o\xE1n', 'ti\u1EC1n b\u1EA1c th\u0103ng tr\u1EA7m, c\u1EE9ng nh\u1EAFc, c\xF4 \u0111\u1ED9c')), to('Thi\xEAn \u0110\u1ED3ng', new MajorText('Hi\u1EC1n h\xF2a, vui v\u1EBB, d\u1EC5 th\xEDch nghi, \u0111\u01B0\u1EE3c h\u01B0\u1EDFng ph\xFAc; t\u1EEB trung v\u1EADn tr\u1EDF \u0111i \u0111\u1EDDi s\u1ED1ng an nh\xE0n, kh\xE1 gi\u1EA3.', 'Thi\u1EBFu quy\u1EBFt \u0111o\xE1n, hay thay \u0111\u1ED5i, ham ch\u01A1i; thu\u1EDF nh\u1ECF v\u1EA5t v\u1EA3, ph\u1EA3i t\u1EF1 l\u1EADp m\u1EDBi th\xE0nh.', '\xEAm \u1EA5m, h\xF2a thu\u1EADn, h\u01B0\u1EDFng ph\xFAc', 'thay \u0111\u1ED5i th\u1EA5t th\u01B0\u1EDDng, thi\u1EBFu b\u1EC1n v\u1EEFng')), to('Li\xEAm Trinh', new MajorText('Li\xEAm ch\xEDnh, nghi\xEAm kh\u1EAFc, c\xF3 k\u1EF7 lu\u1EADt v\xE0 tham v\u1ECDng; h\u1EE3p ng\xE0nh c\xF4ng an, qu\xE2n \u0111\u1ED9i, lu\u1EADt ph\xE1p, qu\u1EA3n l\xFD.', 'N\xF3ng n\u1EA3y, li\u1EC1u l\u0129nh, d\u1EC5 d\xEDnh th\u1ECB phi, ki\u1EC7n t\u1EE5ng ho\u1EB7c tai n\u1EA1n; c\u1EA7n s\u1ED1ng trong khu\xF4n ph\xE9p, tr\xE1nh vi\u1EC7c ph\u1EA1m ph\xE1p.', 'nghi\xEAm t\xFAc, c\xF3 nguy\xEAn t\u1EAFc, \u0111\u01B0\u1EE3c tr\u1ECDng d\u1EE5ng', 'd\u1EC5 c\xF3 th\u1ECB phi, ki\u1EC7n t\u1EE5ng, va ch\u1EA1m')), to('Thi\xEAn Ph\u1EE7', new MajorText('\xD4n h\xF2a, c\u1EA9n tr\u1ECDng, r\u1ED9ng l\u01B0\u1EE3ng; gi\u1ECFi qu\u1EA3n l\xFD t\xE0i ch\xEDnh, \u0111\u1EDDi s\u1ED1ng sung t\xFAc, c\xF3 c\u1EE7a \u0111\u1EC3 d\xE0nh.', 'B\u1EA3o th\u1EE7, th\u1EADn tr\u1ECDng qu\xE1 m\u1EE9c, t\xE0i l\u1ED9c \u1EDF m\u1EE9c trung b\xECnh; g\u1EB7p Tu\u1EA7n, Tri\u1EC7t hay Kh\xF4ng Ki\u1EBFp th\xEC nh\u01B0 kho r\u1ED7ng, c\u1EA7n ti\u1EBFt ki\u1EC7m.', 'sung t\xFAc, \u1ED5n \u0111\u1ECBnh, c\xF3 t\xEDch l\u0169y', '\u1EDF m\u1EE9c trung b\xECnh, c\u1EA7n ti\u1EBFt ki\u1EC7m')), to('Th\xE1i \xC2m', new MajorText('D\u1ECBu d\xE0ng, tinh t\u1EBF, gi\xE0u c\u1EA3m x\xFAc, c\xF3 khi\u1EBFu ngh\u1EC7 thu\u1EADt; nh\xE0 \u0111\u1EA5t, t\xE0i s\u1EA3n t\u1ED1t, \u0111\u01B0\u1EE3c qu\xFD nh\xE2n n\u1EEF gi\xFAp.', '\u0110a s\u1EA7u \u0111a c\u1EA3m, hay lo \xE2u, ti\u1EC1n b\u1EA1c b\u1EA5p b\xEAnh; quan h\u1EC7 v\u1EDBi m\u1EB9 ho\u1EB7c ng\u01B0\u1EDDi th\xE2n n\u1EEF d\u1EC5 tr\u1EAFc tr\u1EDF.', '\xEAm \u0111\u1EB9p, c\xF3 t\xE0i s\u1EA3n, \u0111\u01B0\u1EE3c qu\xFD nh\xE2n n\u1EEF gi\xFAp', 'b\u1EA5p b\xEAnh, nhi\u1EC1u lo \xE2u')), to('Tham Lang', new MajorText('N\u0103ng \u0111\u1ED9ng, giao ti\u1EBFp gi\u1ECFi, \u0111a t\xE0i, ham h\u1ECDc h\u1ECFi; l\xE0m \u0103n ph\xE1t \u0111\u1EA1t, th\u01B0\u1EDDng \u0111\u1EBFn trung ni\xEAn m\u1EDBi ph\xE1t m\u1EA1nh.', 'Ham vui, tham v\u1ECDng l\u1EDBn, d\u1EC5 sa v\xE0o t\u1EEDu s\u1EAFc, c\u1EDD b\u1EA1c; t\xECnh c\u1EA3m ph\u1EE9c t\u1EA1p, c\u1EA7n bi\u1EBFt ti\u1EBFt ch\u1EBF.', 'n\u0103ng \u0111\u1ED9ng, nhi\u1EC1u c\u01A1 h\u1ED9i, ph\xE1t tri\u1EC3n', 'nhi\u1EC1u c\xE1m d\u1ED7, d\u1EC5 sa \u0111\xE0')), to('C\u1EF1 M\xF4n', new MajorText('\u0102n n\xF3i s\u1EAFc s\u1EA3o, l\xFD lu\u1EADn gi\u1ECFi; h\u1EE3p ngh\u1EC1 lu\u1EADt s\u01B0, gi\xE1o vi\xEAn, MC, bu\xF4n b\xE1n b\u1EB1ng l\u1EDDi n\xF3i.', 'Hay g\u1EB7p th\u1ECB phi, kh\u1EA9u thi\u1EC7t, hi\u1EC3u l\u1EA7m; d\u1EC5 \u0111a nghi, kh\xF3 h\u1EE3p t\xE1c l\xE2u d\xE0i; n\xEAn c\u1EA9n tr\u1ECDng l\u1EDDi n\xF3i.', 'nh\u1EDD l\u1EDDi n\xF3i, l\xFD l\u1EBD m\xE0 th\xE0nh c\xF4ng', 'd\u1EC5 c\xF3 th\u1ECB phi, b\u1EA5t \u0111\u1ED3ng, hi\u1EC3u l\u1EA7m')), to('Thi\xEAn T\u01B0\u1EDBng', new MajorText('Ch\xEDnh tr\u1EF1c, ngh\u0129a hi\u1EC7p, th\xEDch gi\xFAp ng\u01B0\u1EDDi; c\xF3 t\xE0i t\u1ED5 ch\u1EE9c, \u0111\u01B0\u1EE3c t\xEDn nhi\u1EC7m, \u0103n m\u1EB7c ch\u1EC9nh t\u1EC1.', 'Hay \xF4m vi\u1EC7c c\u1EE7a ng\u01B0\u1EDDi kh\xE1c, d\u1EC5 b\u1ECB li\xEAn l\u1EE5y; c\xF4ng danh tr\u1EAFc tr\u1EDF, c\u1EA7n ch\u1ECDn ng\u01B0\u1EDDi m\xE0 giao du.', '\u0111\u01B0\u1EE3c t\xEDn nhi\u1EC7m, c\xF3 ng\u01B0\u1EDDi gi\xFAp, \u1ED5n \u0111\u1ECBnh', 'd\u1EC5 b\u1ECB li\xEAn l\u1EE5y, tr\u1EAFc tr\u1EDF')), to('Thi\xEAn L\u01B0\u01A1ng', new MajorText('Hi\u1EC1n l\xE0nh, nh\xE2n h\u1EADu, ch\xEDn ch\u1EAFn, th\xEDch l\xE0m vi\u1EC7c thi\u1EC7n; \u0111\u01B0\u1EE3c che ch\u1EDF, g\u1EB7p n\u1EA1n c\xF3 ng\u01B0\u1EDDi c\u1EE9u; h\u1EE3p ng\xE0nh y, gi\xE1o d\u1EE5c, t\u01B0 v\u1EA5n.', 'Hay lo chuy\u1EC7n bao \u0111\u1ED3ng, c\xF4 \u0111\u1ED9c, th\xEDch phi\xEAu l\u01B0u; d\u1EC5 g\u1EB7p chuy\u1EC7n phi\u1EC1n ph\u1EE9c v\u1EC1 sau.', '\u0111\u01B0\u1EE3c che ch\u1EDF, g\u1EB7p d\u1EEF h\xF3a l\xE0nh', 'hay v\u01B0\u1EDBng chuy\u1EC7n phi\u1EC1n, c\xF4 \u0111\u1ED9c')), to('Th\u1EA5t S\xE1t', new MajorText('D\u0169ng m\xE3nh, quy\u1EBFt \u0111o\xE1n, d\xE1m ngh\u0129 d\xE1m l\xE0m, c\xF3 t\xE0i l\xE3nh \u0111\u1EA1o; h\u1EE3p qu\xE2n s\u1EF1, kinh doanh m\u1EA1o hi\u1EC3m.', 'N\xF3ng n\u1EA3y, li\u1EC1u l\u0129nh, cu\u1ED9c \u0111\u1EDDi nhi\u1EC1u th\u0103ng tr\u1EA7m, d\u1EC5 g\u1EB7p tai n\u1EA1n; c\u1EA7n th\u1EADn tr\u1ECDng v\xE0 ki\u1EC1m ch\u1EBF.', 'm\u1EA1nh m\u1EBD, quy\u1EBFt \u0111o\xE1n, t\u1EA1o \u0111\u01B0\u1EE3c th\xE0nh qu\u1EA3 l\u1EDBn', 'bi\u1EBFn \u0111\u1ED9ng m\u1EA1nh, d\u1EC5 va ch\u1EA1m')), to('Ph\xE1 Qu\xE2n', new MajorText('Can \u0111\u1EA3m, d\xE1m thay \u0111\u1ED5i, gi\u1ECFi khai ph\xE1 v\xE0 l\u1EADp nghi\u1EC7p; h\u1EE3p k\u1EF9 thu\u1EADt, kinh doanh, c\xF4ng vi\u1EC7c \u0111\u1ED5i m\u1EDBi.', 'T\xEDnh kh\xED th\u1EA5t th\u01B0\u1EDDng, hao t\xE1n, hay thay \u0111\u1ED5i ngh\u1EC1 nghi\u1EC7p v\xE0 ch\u1ED7 \u1EDF; t\xECnh c\u1EA3m d\u1EC5 tr\u1EAFc tr\u1EDF.', '\u0111\u1ED5i m\u1EDBi, ph\xE1 c\u0169 l\u1EADp m\u1EDBi th\xE0nh c\xF4ng', 'hao t\xE1n, \u0111\u1ED5 v\u1EE1, thay \u0111\u1ED5i li\xEAn t\u1EE5c'))]);
}
protoOf(Interpretation).wo = function (chart, palace) {
  // Inline function 'kotlin.collections.sumOf' call
  var sum = 0;
  var tmp0_iterator = palace.pj().g();
  while (tmp0_iterator.h()) {
    var element = tmp0_iterator.i();
    var tmp = sum;
    // Inline function 'com.tuvi.core.Interpretation.palaceScore.<anonymous>' call
    sum = tmp + majorScore(Interpretation_getInstance(), element) | 0;
  }
  var major = sum;
  if (palace.pj().l()) {
    // Inline function 'kotlin.collections.sumOf' call
    var sum_0 = 0;
    var tmp0_iterator_0 = chart.fl(palace).pj().g();
    while (tmp0_iterator_0.h()) {
      var element_0 = tmp0_iterator_0.i();
      var tmp_0 = sum_0;
      // Inline function 'com.tuvi.core.Interpretation.palaceScore.<anonymous>' call
      sum_0 = tmp_0 + majorScore(Interpretation_getInstance(), element_0) | 0;
    }
    major = sum_0 / 2 | 0;
  }
  var tmp$ret$4;
  $l$block: {
    // Inline function 'kotlin.collections.count' call
    var this_0 = palace.gl();
    var tmp_1;
    if (isInterface(this_0, Collection)) {
      tmp_1 = this_0.l();
    } else {
      tmp_1 = false;
    }
    if (tmp_1) {
      tmp$ret$4 = 0;
      break $l$block;
    }
    var count = 0;
    var tmp0_iterator_1 = this_0.g();
    while (tmp0_iterator_1.h()) {
      var element_1 = tmp0_iterator_1.i();
      // Inline function 'com.tuvi.core.Interpretation.palaceScore.<anonymous>' call
      if (element_1.ag().equals(StarKind_CAT_getInstance())) {
        count = count + 1 | 0;
        checkCountOverflow(count);
      }
    }
    tmp$ret$4 = count;
  }
  var good = tmp$ret$4;
  var tmp$ret$6;
  $l$block_0: {
    // Inline function 'kotlin.collections.count' call
    var this_1 = palace.gl();
    var tmp_2;
    if (isInterface(this_1, Collection)) {
      tmp_2 = this_1.l();
    } else {
      tmp_2 = false;
    }
    if (tmp_2) {
      tmp$ret$6 = 0;
      break $l$block_0;
    }
    var count_0 = 0;
    var tmp0_iterator_2 = this_1.g();
    while (tmp0_iterator_2.h()) {
      var element_2 = tmp0_iterator_2.i();
      // Inline function 'com.tuvi.core.Interpretation.palaceScore.<anonymous>' call
      if (element_2.ag().equals(StarKind_SAT_getInstance())) {
        count_0 = count_0 + 1 | 0;
        checkCountOverflow(count_0);
      }
    }
    tmp$ret$6 = count_0;
  }
  var bad = tmp$ret$6;
  var score = (major + good | 0) - bad | 0;
  if (palace.wc_1 || palace.xc_1)
    score = score / 2 | 0;
  return score;
};
protoOf(Interpretation).of = function (chart, palace) {
  var isMenh = palace.oc_1 === chart.nd_1;
  // Inline function 'kotlin.collections.mutableListOf' call
  var paragraphs = ArrayList_init_$Create$();
  var majors = palace.pj();
  if (majors.l()) {
    var opp = chart.fl(palace);
    // Inline function 'kotlin.collections.plusAssign' call
    var tmp = 'Cung v\xF4 ch\xEDnh di\u1EC7u (kh\xF4ng c\xF3 ch\xEDnh tinh), m\u01B0\u1EE3n ch\xEDnh tinh cung xung chi\u1EBFu ' + opp.qc_1 + ' (' + opp.yc() + '): ';
    // Inline function 'kotlin.text.ifEmpty' call
    var tmp_0 = opp.pj();
    var this_0 = joinToString_0(tmp_0, ', ', VOID, VOID, VOID, VOID, Interpretation$readPalace$lambda);
    // Inline function 'kotlin.contracts.contract' call
    var tmp_1;
    // Inline function 'kotlin.text.isEmpty' call
    if (charSequenceLength(this_0) === 0) {
      // Inline function 'com.tuvi.core.Interpretation.readPalace.<anonymous>' call
      tmp_1 = 'kh\xF4ng c\xF3';
    } else {
      tmp_1 = this_0;
    }
    var element = tmp + tmp_1 + '. \u1EA2nh h\u01B0\u1EDFng c\u1EE7a cung n\xE0y ph\u1EE5 thu\u1ED9c nhi\u1EC1u v\xE0o ph\u1EE5 tinh v\xE0 ho\xE0n c\u1EA3nh; t\u1ED1t x\u1EA5u th\u01B0\u1EDDng ch\u1EC9 \u1EDF m\u1EE9c v\u1EEBa ph\u1EA3i.';
    paragraphs.e(element);
    // Inline function 'kotlin.collections.forEach' call
    var tmp0_iterator = opp.pj().g();
    while (tmp0_iterator.h()) {
      var element_0 = tmp0_iterator.i();
      $l$block: {
        // Inline function 'com.tuvi.core.Interpretation.readPalace.<anonymous>' call
        var tmp0_elvis_lhs = Interpretation_getInstance().nf_1.l1(element_0.ve_1);
        var tmp_2;
        if (tmp0_elvis_lhs == null) {
          break $l$block;
        } else {
          tmp_2 = tmp0_elvis_lhs;
        }
        var t = tmp_2;
        // Inline function 'kotlin.collections.plusAssign' call
        var element_1 = '\u2022 ' + element_0.ve_1 + ' (xung chi\u1EBFu): ' + (isGood(Interpretation_getInstance(), element_0) ? t.uo_1 + '.' : t.vo_1 + '.');
        paragraphs.e(element_1);
      }
    }
  } else {
    // Inline function 'kotlin.collections.forEach' call
    var tmp0_iterator_0 = majors.g();
    while (tmp0_iterator_0.h()) {
      var element_2 = tmp0_iterator_0.i();
      $l$block_0: {
        // Inline function 'com.tuvi.core.Interpretation.readPalace.<anonymous>' call
        var tmp0_elvis_lhs_0 = Interpretation_getInstance().nf_1.l1(element_2.ve_1);
        var tmp_3;
        if (tmp0_elvis_lhs_0 == null) {
          break $l$block_0;
        } else {
          tmp_3 = tmp0_elvis_lhs_0;
        }
        var t_0 = tmp_3;
        var tmp1_safe_receiver = element_2.we_1;
        var tmp2_safe_receiver = tmp1_safe_receiver == null ? null : tmp1_safe_receiver.eg_1;
        var tmp_4;
        if (tmp2_safe_receiver == null) {
          tmp_4 = null;
        } else {
          // Inline function 'kotlin.let' call
          // Inline function 'kotlin.contracts.contract' call
          // Inline function 'com.tuvi.core.Interpretation.readPalace.<anonymous>.<anonymous>' call
          tmp_4 = ' \u2013 ' + tmp2_safe_receiver + ' \u0111\u1ECBa';
        }
        var tmp3_elvis_lhs = tmp_4;
        var b = tmp3_elvis_lhs == null ? '' : tmp3_elvis_lhs;
        var tmp_5;
        if (isMenh) {
          tmp_5 = isGood(Interpretation_getInstance(), element_2) ? t_0.so_1 : t_0.to_1;
        } else {
          // Inline function 'kotlin.text.replaceFirstChar' call
          var this_1 = isGood(Interpretation_getInstance(), element_2) ? t_0.uo_1 : t_0.vo_1;
          var tmp_6;
          // Inline function 'kotlin.text.isNotEmpty' call
          if (charSequenceLength(this_1) > 0) {
            // Inline function 'com.tuvi.core.Interpretation.readPalace.<anonymous>.<anonymous>' call
            // Inline function 'kotlin.text.uppercase' call
            var this_2 = charSequenceGet(this_1, 0);
            // Inline function 'kotlin.js.unsafeCast' call
            // Inline function 'kotlin.js.asDynamic' call
            var tmp$ret$12 = toString(this_2).toUpperCase();
            var tmp_7 = toString_1(tmp$ret$12);
            // Inline function 'kotlin.text.substring' call
            // Inline function 'kotlin.js.asDynamic' call
            tmp_6 = tmp_7 + this_1.substring(1);
          } else {
            tmp_6 = this_1;
          }
          tmp_5 = tmp_6 + '.';
        }
        var text = tmp_5;
        // Inline function 'kotlin.collections.plusAssign' call
        var element_3 = '\u2022 ' + element_2.ve_1 + b + ': ' + Stars_getInstance().ki(element_2.ve_1).oi_1 + ' ' + text;
        paragraphs.e(element_3);
      }
    }
    if (majors.j() === 2) {
      // Inline function 'kotlin.collections.plusAssign' call
      var element_4 = 'Hai ch\xEDnh tinh \u0111\u1ED3ng cung b\u1ED5 tr\u1EE3 cho nhau; n\xEAn x\xE9t c\u1EA3 t\xEDnh ch\u1EA5t c\u1EE7a t\u1EEBng sao.';
      paragraphs.e(element_4);
    }
  }
  // Inline function 'kotlin.collections.filter' call
  // Inline function 'kotlin.collections.filterTo' call
  var this_3 = palace.gl();
  var destination = ArrayList_init_$Create$();
  var tmp0_iterator_1 = this_3.g();
  while (tmp0_iterator_1.h()) {
    var element_5 = tmp0_iterator_1.i();
    // Inline function 'com.tuvi.core.Interpretation.readPalace.<anonymous>' call
    if (startsWith(element_5.ve_1, 'H\xF3a ')) {
      destination.e(element_5);
    }
  }
  var hoa = destination;
  // Inline function 'kotlin.collections.isNotEmpty' call
  if (!hoa.l()) {
    // Inline function 'kotlin.collections.plusAssign' call
    var element_6 = 'T\u1EE9 H\xF3a: ' + brief(this, hoa);
    paragraphs.e(element_6);
  }
  // Inline function 'kotlin.collections.filter' call
  // Inline function 'kotlin.collections.filterTo' call
  var this_4 = palace.gl();
  var destination_0 = ArrayList_init_$Create$();
  var tmp0_iterator_2 = this_4.g();
  while (tmp0_iterator_2.h()) {
    var element_7 = tmp0_iterator_2.i();
    // Inline function 'com.tuvi.core.Interpretation.readPalace.<anonymous>' call
    if (element_7.ag().equals(StarKind_CAT_getInstance()) && !startsWith(element_7.ve_1, 'H\xF3a ')) {
      destination_0.e(element_7);
    }
  }
  var good = destination_0;
  // Inline function 'kotlin.collections.filter' call
  // Inline function 'kotlin.collections.filterTo' call
  var this_5 = palace.gl();
  var destination_1 = ArrayList_init_$Create$();
  var tmp0_iterator_3 = this_5.g();
  while (tmp0_iterator_3.h()) {
    var element_8 = tmp0_iterator_3.i();
    // Inline function 'com.tuvi.core.Interpretation.readPalace.<anonymous>' call
    if (element_8.ag().equals(StarKind_SAT_getInstance()) && !(element_8.ve_1 === 'H\xF3a K\u1EF5')) {
      destination_1.e(element_8);
    }
  }
  var bad = destination_1;
  var lucSat = setOf_0(['K\xECnh D\u01B0\u01A1ng', '\u0110\xE0 La', 'H\u1ECFa Tinh', 'Linh Tinh', '\u0110\u1ECBa Kh\xF4ng', '\u0110\u1ECBa Ki\u1EBFp']);
  var importantGood = setOf_0(['T\u1EA3 Ph\xF9', 'H\u1EEFu B\u1EADt', 'V\u0103n X\u01B0\u01A1ng', 'V\u0103n Kh\xFAc', 'Thi\xEAn Kh\xF4i', 'Thi\xEAn Vi\u1EC7t', 'L\u1ED9c T\u1ED3n']);
  // Inline function 'kotlin.collections.filter' call
  // Inline function 'kotlin.collections.filterTo' call
  var destination_2 = ArrayList_init_$Create$();
  var tmp0_iterator_4 = good.g();
  while (tmp0_iterator_4.h()) {
    var element_9 = tmp0_iterator_4.i();
    // Inline function 'com.tuvi.core.Interpretation.readPalace.<anonymous>' call
    if (importantGood.f1(element_9.ve_1)) {
      destination_2.e(element_9);
    }
  }
  var keyGood = destination_2;
  // Inline function 'kotlin.collections.isNotEmpty' call
  if (!keyGood.l()) {
    // Inline function 'kotlin.collections.plusAssign' call
    var element_10 = '\u0110\u01B0\u1EE3c c\xE1t tinh h\u1ED7 tr\u1EE3: ' + brief(this, keyGood);
    paragraphs.e(element_10);
  }
  // Inline function 'kotlin.collections.filter' call
  // Inline function 'kotlin.collections.filterTo' call
  var destination_3 = ArrayList_init_$Create$();
  var tmp0_iterator_5 = bad.g();
  while (tmp0_iterator_5.h()) {
    var element_11 = tmp0_iterator_5.i();
    // Inline function 'com.tuvi.core.Interpretation.readPalace.<anonymous>' call
    if (lucSat.f1(element_11.ve_1)) {
      destination_3.e(element_11);
    }
  }
  var keyBad = destination_3;
  // Inline function 'kotlin.collections.isNotEmpty' call
  if (!keyBad.l()) {
    // Inline function 'kotlin.collections.plusAssign' call
    var element_12 = 'G\u1EB7p s\xE1t tinh: ' + brief(this, keyBad);
    paragraphs.e(element_12);
  }
  // Inline function 'kotlin.collections.filterNot' call
  // Inline function 'kotlin.collections.filterNotTo' call
  var destination_4 = ArrayList_init_$Create$();
  var tmp0_iterator_6 = good.g();
  while (tmp0_iterator_6.h()) {
    var element_13 = tmp0_iterator_6.i();
    // Inline function 'com.tuvi.core.Interpretation.readPalace.<anonymous>' call
    if (!keyGood.f1(element_13)) {
      destination_4.e(element_13);
    }
  }
  var otherGood = destination_4;
  // Inline function 'kotlin.collections.filterNot' call
  // Inline function 'kotlin.collections.filterNotTo' call
  var destination_5 = ArrayList_init_$Create$();
  var tmp0_iterator_7 = bad.g();
  while (tmp0_iterator_7.h()) {
    var element_14 = tmp0_iterator_7.i();
    // Inline function 'com.tuvi.core.Interpretation.readPalace.<anonymous>' call
    if (!keyBad.f1(element_14)) {
      destination_5.e(element_14);
    }
  }
  var otherBad = destination_5;
  // Inline function 'kotlin.collections.isNotEmpty' call
  if (!otherGood.l()) {
    // Inline function 'kotlin.collections.plusAssign' call
    var element_15 = 'Ph\u1EE5 tinh t\u1ED1t kh\xE1c: ' + starList(this, otherGood) + '.';
    paragraphs.e(element_15);
  }
  // Inline function 'kotlin.collections.isNotEmpty' call
  if (!otherBad.l()) {
    // Inline function 'kotlin.collections.plusAssign' call
    var element_16 = 'Ph\u1EE5 tinh x\u1EA5u kh\xE1c: ' + starList(this, otherBad) + '.';
    paragraphs.e(element_16);
  }
  if (palace.wc_1 || palace.xc_1) {
    // Inline function 'kotlin.takeIf' call
    var this_6 = 'Tu\u1EA7n';
    // Inline function 'kotlin.contracts.contract' call
    var tmp_8;
    // Inline function 'com.tuvi.core.Interpretation.readPalace.<anonymous>' call
    if (palace.wc_1) {
      tmp_8 = this_6;
    } else {
      tmp_8 = null;
    }
    var tmp_9 = tmp_8;
    // Inline function 'kotlin.takeIf' call
    var this_7 = 'Tri\u1EC7t';
    // Inline function 'kotlin.contracts.contract' call
    var tmp_10;
    // Inline function 'com.tuvi.core.Interpretation.readPalace.<anonymous>' call
    if (palace.xc_1) {
      tmp_10 = this_7;
    } else {
      tmp_10 = null;
    }
    var tmp$ret$45 = tmp_10;
    var which = joinToString_0(listOfNotNull([tmp_9, tmp$ret$45]), ' v\xE0 ');
    // Inline function 'kotlin.collections.plusAssign' call
    var element_17 = 'C\xF3 ' + which + ' \xE1n ng\u1EEF: l\xE0m gi\u1EA3m c\u1EA3 c\xE1i t\u1ED1t l\u1EABn c\xE1i x\u1EA5u c\u1EE7a cung n\xE0y; th\u01B0\u1EDDng tr\u1EAFc tr\u1EDF l\xFAc \u0111\u1EA7u, v\u1EC1 sau m\u1EDBi \u1ED5n \u0111\u1ECBnh.';
    paragraphs.e(element_17);
  }
  var score = this.wo(chart, palace);
  var tmp_11 = ratingOf(this, score);
  // Inline function 'kotlin.text.orEmpty' call
  var tmp0_elvis_lhs_1 = this.mf_1.l1(palace.qc_1);
  var tmp$ret$46 = tmp0_elvis_lhs_1 == null ? '' : tmp0_elvis_lhs_1;
  return new PalaceReading(palace, tmp_11, score, tmp$ret$46, paragraphs);
};
protoOf(Interpretation).zg = function (chart) {
  // Inline function 'kotlin.collections.mutableListOf' call
  var sections = ArrayList_init_$Create$();
  // Inline function 'kotlin.collections.mutableListOf' call
  var general = ArrayList_init_$Create$();
  // Inline function 'kotlin.collections.plusAssign' call
  var element = chart.jd_1 + ', b\u1EA3n m\u1EC7nh ' + chart.ld_1.wb_1 + ' (h\xE0nh ' + chart.ld_1.xb_1.tb_1 + '), ' + chart.md_1.df_1 + '.';
  general.e(element);
  // Inline function 'kotlin.collections.plusAssign' call
  var tmp;
  if (chart.sd_1) {
    tmp = '\xC2m D\u01B0\u01A1ng thu\u1EADn l\xFD: tu\u1ED5i v\xE0 cung M\u1EC7nh c\xF9ng t\xEDnh \xE2m d\u01B0\u01A1ng, l\xE0m vi\u1EC7c g\xEC c\u0169ng thu\u1EADn l\u1EE3i h\u01A1n.';
  } else {
    tmp = '\xC2m D\u01B0\u01A1ng ngh\u1ECBch l\xFD: tu\u1ED5i v\xE0 cung M\u1EC7nh kh\xE1c t\xEDnh \xE2m d\u01B0\u01A1ng, hay g\u1EB7p tr\u1EAFc tr\u1EDF, c\u1EA7n ki\xEAn tr\xEC h\u01A1n ng\u01B0\u1EDDi.';
  }
  var element_0 = tmp;
  general.e(element_0);
  var m = chart.ld_1.xb_1;
  var c = chart.md_1.ef_1;
  // Inline function 'kotlin.collections.plusAssign' call
  var element_1 = c.ub(m) ? 'C\u1EE5c sinh M\u1EC7nh (' + c.tb_1 + ' sinh ' + m.tb_1 + '): r\u1EA5t t\u1ED1t, \u0111\u01B0\u1EE3c ho\xE0n c\u1EA3nh h\u1ED7 tr\u1EE3, d\u1EC5 th\xE0nh c\xF4ng.' : m.ub(c) ? 'M\u1EC7nh sinh C\u1EE5c (' + m.tb_1 + ' sinh ' + c.tb_1 + '): kh\xE1 t\u1ED1t nh\u01B0ng ph\u1EA3i b\u1ECF nhi\u1EC1u c\xF4ng s\u1EE9c, hao t\xE2m l\u1EF1c.' : c.vb(m) ? 'C\u1EE5c kh\u1EAFc M\u1EC7nh (' + c.tb_1 + ' kh\u1EAFc ' + m.tb_1 + '): b\u1EA5t l\u1EE3i, hay g\u1EB7p tr\u1EDF ng\u1EA1i, c\u1EA7n n\u1ED7 l\u1EF1c v\xE0 c\u1EA9n tr\u1ECDng.' : m.vb(c) ? 'M\u1EC7nh kh\u1EAFc C\u1EE5c (' + m.tb_1 + ' kh\u1EAFc ' + c.tb_1 + '): v\u1EA5t v\u1EA3 nh\u01B0ng c\xF3 th\u1EC3 v\u01B0\u1EE3t qua b\u1EB1ng \xFD ch\xED.' : 'M\u1EC7nh v\xE0 C\u1EE5c \u0111\u1ED3ng h\xE0nh (' + m.tb_1 + '): b\xECnh h\xF2a, \u1ED5n \u0111\u1ECBnh.';
  general.e(element_1);
  // Inline function 'kotlin.collections.plusAssign' call
  var element_2 = 'M\u1EC7nh an t\u1EA1i ' + chart.qj().yc() + ', Th\xE2n c\u01B0 ' + chart.rd_1 + ' (' + chart.xo().yc() + '). ' + ('Ch\u1EE7 M\u1EC7nh: ' + chart.pd_1 + ', Ch\u1EE7 Th\xE2n: ' + chart.qd_1 + '.');
  general.e(element_2);
  // Inline function 'kotlin.collections.plusAssign' call
  var element_3 = 'Cung M\u1EC7nh cho bi\u1EBFt b\u1EA3n ch\u1EA5t con ng\u01B0\u1EDDi (n\u1EEDa \u0111\u1EDDi tr\u01B0\u1EDBc); cung Th\xE2n cho bi\u1EBFt khuynh h\u01B0\u1EDBng ' + ('v\xE0 k\u1EBFt qu\u1EA3 v\u1EC1 sau (t\u1EEB kho\u1EA3ng 30 tu\u1ED5i). Th\xE2n c\u01B0 ' + chart.rd_1 + ' cho th\u1EA5y v\u1EC1 sau ng\u01B0\u1EDDi n\xE0y \u0111\u1EB7t n\u1EB7ng ') + ('chuy\u1EC7n ' + this.mf_1.l1(chart.rd_1) + '.');
  general.e(element_3);
  // Inline function 'kotlin.collections.plusAssign' call
  var element_4 = new ReadingSection('T\u1ED5ng quan', general);
  sections.e(element_4);
  // Inline function 'kotlin.collections.plusAssign' call
  var element_5 = new ReadingSection('Cung M\u1EC7nh \u2013 ' + this.mf_1.l1('M\u1EC7nh'), this.of(chart, chart.qj()).lf_1);
  sections.e(element_5);
  if (!(chart.od_1 === chart.nd_1)) {
    // Inline function 'kotlin.collections.plusAssign' call
    var element_6 = new ReadingSection('Cung Th\xE2n (c\u01B0 ' + chart.rd_1 + ')', this.of(chart, chart.xo()).lf_1);
    sections.e(element_6);
  }
  var tmp0_safe_receiver = chart.wd_1;
  var tmp_0;
  if (tmp0_safe_receiver == null) {
    tmp_0 = null;
  } else {
    // Inline function 'kotlin.let' call
    // Inline function 'kotlin.contracts.contract' call
    // Inline function 'com.tuvi.core.Interpretation.overview.<anonymous>' call
    tmp_0 = chart.td_1.k(tmp0_safe_receiver);
  }
  var daiHan = tmp_0;
  var viewYear = chart.ad_1.vg_1;
  // Inline function 'kotlin.collections.mutableListOf' call
  var hanParas = ArrayList_init_$Create$();
  if (!(daiHan == null)) {
    var r = this.of(chart, daiHan);
    // Inline function 'kotlin.collections.plusAssign' call
    var element_7 = '\u0110\u1EA1i h\u1EA1n ' + daiHan.sc_1 + '\u2013' + (daiHan.sc_1 + 9 | 0) + ' tu\u1ED5i t\u1EA1i cung ' + daiHan.qc_1 + ' (' + daiHan.yc() + '), ' + ('\u0111\xE1nh gi\xE1: ' + r.if_1.jg_1 + '. Giai \u0111o\u1EA1n n\xE0y n\u1ED5i b\u1EADt v\u1EC1 ' + r.kf_1 + '.');
    hanParas.e(element_7);
    // Inline function 'kotlin.collections.plusAssign' call
    var elements = take(r.lf_1, 3);
    addAll(hanParas, elements);
  } else {
    // Inline function 'kotlin.collections.plusAssign' call
    var element_8 = 'Ch\u01B0a \u0111\u1EBFn \u0111\u1EA1i h\u1EA1n \u0111\u1EA7u ti\xEAn (b\u1EAFt \u0111\u1EA7u t\u1EEB ' + chart.md_1.cf_1 + ' tu\u1ED5i).';
    hanParas.e(element_8);
  }
  var tieu = chart.td_1.k(chart.xd_1);
  var tr = this.of(chart, tieu);
  // Inline function 'kotlin.collections.plusAssign' call
  var element_9 = 'Ti\u1EC3u h\u1EA1n n\u0103m ' + viewYear + ' (' + chart.ud_1 + ', ' + chart.vd_1 + ' tu\u1ED5i \xE2m) t\u1EA1i cung ' + tieu.qc_1 + ' ' + ('(' + tieu.yc() + '), \u0111\xE1nh gi\xE1: ' + tr.if_1.jg_1 + '. N\u0103m nay n\xEAn ch\xFA \xFD chuy\u1EC7n ' + tr.kf_1 + '.');
  hanParas.e(element_9);
  var luu = tieu.pf();
  // Inline function 'kotlin.collections.isNotEmpty' call
  if (!luu.l()) {
    // Inline function 'kotlin.collections.plusAssign' call
    var element_10 = 'Sao l\u01B0u ni\xEAn t\u1EA1i cung ti\u1EC3u h\u1EA1n: ' + starList(this, luu) + '.';
    hanParas.e(element_10);
  }
  var luuTaiMenh = chart.qj().pf();
  // Inline function 'kotlin.collections.isNotEmpty' call
  if (!luuTaiMenh.l()) {
    // Inline function 'kotlin.collections.plusAssign' call
    var element_11 = 'Sao l\u01B0u ni\xEAn chi\u1EBFu v\xE0o cung M\u1EC7nh: ' + starList(this, luuTaiMenh) + '.';
    hanParas.e(element_11);
  }
  // Inline function 'kotlin.collections.plusAssign' call
  var element_12 = new ReadingSection('V\u1EADn h\u1EA1n n\u0103m ' + viewYear, hanParas);
  sections.e(element_12);
  return sections;
};
var Interpretation_instance;
function Interpretation_getInstance() {
  if (Interpretation_instance == null)
    new Interpretation();
  return Interpretation_instance;
}
function Rating_TOT_getInstance() {
  Rating_initEntries();
  return Rating_TOT_instance;
}
function Rating_KHA_getInstance() {
  Rating_initEntries();
  return Rating_KHA_instance;
}
function Rating_TRUNG_BINH_getInstance() {
  Rating_initEntries();
  return Rating_TRUNG_BINH_instance;
}
function Rating_CAN_LUU_Y_getInstance() {
  Rating_initEntries();
  return Rating_CAN_LUU_Y_instance;
}
function pad(n, width) {
  return n < 0 ? '-' + padStart((-n | 0).toString(), width - 1 | 0, _Char___init__impl__6a9atx(48)) : padStart(n.toString(), width, _Char___init__impl__6a9atx(48));
}
function SolarDate(day, month, year) {
  this.bb_1 = day;
  this.cb_1 = month;
  this.db_1 = year;
}
protoOf(SolarDate).toString = function () {
  return pad(this.bb_1, 2) + '/' + pad(this.cb_1, 2) + '/' + pad(this.db_1, 4);
};
protoOf(SolarDate).hashCode = function () {
  var result = this.bb_1;
  result = imul_0(result, 31) + this.cb_1 | 0;
  result = imul_0(result, 31) + this.db_1 | 0;
  return result;
};
protoOf(SolarDate).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof SolarDate))
    return false;
  var tmp0_other_with_cast = other instanceof SolarDate ? other : THROW_CCE();
  if (!(this.bb_1 === tmp0_other_with_cast.bb_1))
    return false;
  if (!(this.cb_1 === tmp0_other_with_cast.cb_1))
    return false;
  if (!(this.db_1 === tmp0_other_with_cast.db_1))
    return false;
  return true;
};
function LunarDate(day, month, year, leap) {
  this.ib_1 = day;
  this.jb_1 = month;
  this.kb_1 = year;
  this.lb_1 = leap;
}
protoOf(LunarDate).toString = function () {
  return pad(this.ib_1, 2) + '/' + pad(this.jb_1, 2) + (this.lb_1 ? ' (nhu\u1EADn)' : '') + '/' + pad(this.kb_1, 4);
};
protoOf(LunarDate).hashCode = function () {
  var result = this.ib_1;
  result = imul_0(result, 31) + this.jb_1 | 0;
  result = imul_0(result, 31) + this.kb_1 | 0;
  result = imul_0(result, 31) + getBooleanHashCode(this.lb_1) | 0;
  return result;
};
protoOf(LunarDate).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof LunarDate))
    return false;
  var tmp0_other_with_cast = other instanceof LunarDate ? other : THROW_CCE();
  if (!(this.ib_1 === tmp0_other_with_cast.ib_1))
    return false;
  if (!(this.jb_1 === tmp0_other_with_cast.jb_1))
    return false;
  if (!(this.kb_1 === tmp0_other_with_cast.kb_1))
    return false;
  if (!(this.lb_1 === tmp0_other_with_cast.lb_1))
    return false;
  return true;
};
function int($this, x) {
  // Inline function 'kotlin.math.floor' call
  var tmp$ret$0 = Math.floor(x);
  return numberToInt(tmp$ret$0);
}
function newMoon($this, k) {
  var t = k / 1236.85;
  var t2 = t * t;
  var t3 = t2 * t;
  var dr = 3.141592653589793 / 180;
  var jd1 = 2415020.75933 + 29.53058868 * k + 1.178E-4 * t2 - 1.55E-7 * t3;
  var tmp = jd1;
  // Inline function 'kotlin.math.sin' call
  var x = (166.56 + 132.87 * t - 0.009173 * t2) * dr;
  jd1 = tmp + 3.3E-4 * Math.sin(x);
  var m = 359.2242 + 29.10535608 * k - 3.33E-5 * t2 - 3.47E-6 * t3;
  var mpr = 306.0253 + 385.81691806 * k + 0.0107306 * t2 + 1.236E-5 * t3;
  var f = 21.2964 + 390.67050646 * k - 0.0016528 * t2 - 2.39E-6 * t3;
  var tmp_0 = 0.1734 - 3.93E-4 * t;
  // Inline function 'kotlin.math.sin' call
  var x_0 = m * dr;
  var tmp_1 = tmp_0 * Math.sin(x_0);
  // Inline function 'kotlin.math.sin' call
  var x_1 = 2 * dr * m;
  var c1 = tmp_1 + 0.0021 * Math.sin(x_1);
  var tmp_2 = c1;
  // Inline function 'kotlin.math.sin' call
  var x_2 = mpr * dr;
  var tmp_3 = tmp_2 - 0.4068 * Math.sin(x_2);
  // Inline function 'kotlin.math.sin' call
  var x_3 = dr * 2 * mpr;
  c1 = tmp_3 + 0.0161 * Math.sin(x_3);
  var tmp_4 = c1;
  // Inline function 'kotlin.math.sin' call
  var x_4 = dr * 3 * mpr;
  c1 = tmp_4 - 4.0E-4 * Math.sin(x_4);
  var tmp_5 = c1;
  // Inline function 'kotlin.math.sin' call
  var x_5 = dr * 2 * f;
  var tmp_6 = tmp_5 + 0.0104 * Math.sin(x_5);
  // Inline function 'kotlin.math.sin' call
  var x_6 = dr * (m + mpr);
  c1 = tmp_6 - 0.0051 * Math.sin(x_6);
  var tmp_7 = c1;
  // Inline function 'kotlin.math.sin' call
  var x_7 = dr * (m - mpr);
  var tmp_8 = tmp_7 - 0.0074 * Math.sin(x_7);
  // Inline function 'kotlin.math.sin' call
  var x_8 = dr * (2 * f + m);
  c1 = tmp_8 + 4.0E-4 * Math.sin(x_8);
  var tmp_9 = c1;
  // Inline function 'kotlin.math.sin' call
  var x_9 = dr * (2 * f - m);
  var tmp_10 = tmp_9 - 4.0E-4 * Math.sin(x_9);
  // Inline function 'kotlin.math.sin' call
  var x_10 = dr * (2 * f + mpr);
  c1 = tmp_10 - 6.0E-4 * Math.sin(x_10);
  var tmp_11 = c1;
  // Inline function 'kotlin.math.sin' call
  var x_11 = dr * (2 * f - mpr);
  var tmp_12 = tmp_11 + 0.001 * Math.sin(x_11);
  // Inline function 'kotlin.math.sin' call
  var x_12 = dr * (2 * mpr + m);
  c1 = tmp_12 + 5.0E-4 * Math.sin(x_12);
  var tmp_13;
  if (t < -11) {
    tmp_13 = 0.001 + 8.39E-4 * t + 2.261E-4 * t2 - 8.45E-6 * t3 - 8.1E-8 * t * t3;
  } else {
    tmp_13 = -2.78E-4 + 2.65E-4 * t + 2.62E-4 * t2;
  }
  var deltaT = tmp_13;
  return jd1 + c1 - deltaT;
}
function sunLongitude($this, jdn) {
  var t = (jdn - 2451545.0) / 36525;
  var t2 = t * t;
  var dr = 3.141592653589793 / 180;
  var m = 357.5291 + 35999.0503 * t - 1.559E-4 * t2 - 4.8E-7 * t * t2;
  var l0 = 280.46645 + 36000.76983 * t + 3.032E-4 * t2;
  var tmp = 1.9146 - 0.004817 * t - 1.4E-5 * t2;
  // Inline function 'kotlin.math.sin' call
  var x = dr * m;
  var dl = tmp * Math.sin(x);
  var tmp_0 = dl;
  var tmp_1 = 0.019993 - 1.01E-4 * t;
  // Inline function 'kotlin.math.sin' call
  var x_0 = dr * 2 * m;
  var tmp_2 = tmp_1 * Math.sin(x_0);
  // Inline function 'kotlin.math.sin' call
  var x_1 = dr * 3 * m;
  dl = tmp_0 + (tmp_2 + 2.9E-4 * Math.sin(x_1));
  var l = (l0 + dl) * dr;
  l = l - 3.141592653589793 * 2 * int($this, l / (3.141592653589793 * 2));
  return l;
}
function sunLongitudeSector($this, dayNumber, tz) {
  return int($this, sunLongitude($this, dayNumber - 0.5 - tz / 24) / 3.141592653589793 * 6);
}
function newMoonDay($this, k, tz) {
  return int($this, newMoon($this, k) + 0.5 + tz / 24);
}
function lunarMonth11($this, yy, tz) {
  var off = $this.eb(31, 12, yy) - 2415021 | 0;
  var k = int($this, off / 29.530588853);
  var nm = newMoonDay($this, k, tz);
  if (sunLongitudeSector($this, nm, tz) >= 9)
    nm = newMoonDay($this, k - 1 | 0, tz);
  return nm;
}
function leapMonthOffset($this, a11, tz) {
  var k = int($this, (a11 - 2415021.076998695) / 29.530588853 + 0.5);
  var i = 1;
  var arc = sunLongitudeSector($this, newMoonDay($this, k + i | 0, tz), tz);
  var last;
  do {
    last = arc;
    i = i + 1 | 0;
    arc = sunLongitudeSector($this, newMoonDay($this, k + i | 0, tz), tz);
  }
   while (!(arc === last) && i < 14);
  return i - 1 | 0;
}
function LunarCalendar() {
  this.xa_1 = 7.0;
  this.ya_1 = 57.29577951308232;
}
protoOf(LunarCalendar).eb = function (dd, mm, yy) {
  var a = (14 - mm | 0) / 12 | 0;
  var y = (yy + 4800 | 0) - a | 0;
  var m = (mm + imul_0(12, a) | 0) - 3 | 0;
  var jd = (((((dd + ((imul_0(153, m) + 2 | 0) / 5 | 0) | 0) + imul_0(365, y) | 0) + (y / 4 | 0) | 0) - (y / 100 | 0) | 0) + (y / 400 | 0) | 0) - 32045 | 0;
  if (jd < 2299161)
    jd = (((dd + ((imul_0(153, m) + 2 | 0) / 5 | 0) | 0) + imul_0(365, y) | 0) + (y / 4 | 0) | 0) - 32083 | 0;
  return jd;
};
protoOf(LunarCalendar).yo = function (jd) {
  var b;
  var c;
  if (jd > 2299160) {
    var a = jd + 32044 | 0;
    b = (imul_0(4, a) + 3 | 0) / 146097 | 0;
    c = a - (imul_0(b, 146097) / 4 | 0) | 0;
  } else {
    b = 0;
    c = jd + 32082 | 0;
  }
  var d = (imul_0(4, c) + 3 | 0) / 1461 | 0;
  var e = c - (imul_0(1461, d) / 4 | 0) | 0;
  var m = (imul_0(5, e) + 2 | 0) / 153 | 0;
  var day = (e - ((imul_0(153, m) + 2 | 0) / 5 | 0) | 0) + 1 | 0;
  var month = (m + 3 | 0) - imul_0(12, m / 10 | 0) | 0;
  var year = ((imul_0(b, 100) + d | 0) - 4800 | 0) + (m / 10 | 0) | 0;
  return new SolarDate(day, month, year);
};
protoOf(LunarCalendar).zo = function (dayNumber, tz) {
  return sunLongitude(this, dayNumber + 0.5 - tz / 24) * 57.29577951308232;
};
protoOf(LunarCalendar).za = function (dayNumber, tz, $super) {
  tz = tz === VOID ? 7.0 : tz;
  return $super === VOID ? this.zo(dayNumber, tz) : $super.zo.call(this, dayNumber, tz);
};
protoOf(LunarCalendar).ap = function (date, tz) {
  var dayNumber = this.eb(date.bb_1, date.cb_1, date.db_1);
  var k = int(this, (dayNumber - 2415021.076998695) / 29.530588853) + 1 | 0;
  while (newMoonDay(this, k, tz) > dayNumber) {
    k = k - 1 | 0;
  }
  while (newMoonDay(this, k + 1 | 0, tz) <= dayNumber) {
    k = k + 1 | 0;
  }
  var monthStart = newMoonDay(this, k, tz);
  var a11 = lunarMonth11(this, date.db_1, tz);
  var b11 = a11;
  var lunarYear;
  if (a11 >= monthStart) {
    lunarYear = date.db_1;
    a11 = lunarMonth11(this, date.db_1 - 1 | 0, tz);
  } else {
    lunarYear = date.db_1 + 1 | 0;
    b11 = lunarMonth11(this, date.db_1 + 1 | 0, tz);
  }
  var lunarDay = (dayNumber - monthStart | 0) + 1 | 0;
  var diff = (monthStart - a11 | 0) / 29 | 0;
  var leap = false;
  var lunarMonth = diff + 11 | 0;
  if ((b11 - a11 | 0) > 365) {
    var leapDiff = leapMonthOffset(this, a11, tz);
    if (diff >= leapDiff) {
      lunarMonth = diff + 10 | 0;
      if (diff === leapDiff)
        leap = true;
    }
  }
  if (lunarMonth > 12)
    lunarMonth = lunarMonth - 12 | 0;
  if (lunarMonth >= 11 && diff < 4)
    lunarYear = lunarYear - 1 | 0;
  return new LunarDate(lunarDay, lunarMonth, lunarYear, leap);
};
protoOf(LunarCalendar).fb = function (date, tz, $super) {
  tz = tz === VOID ? 7.0 : tz;
  return $super === VOID ? this.ap(date, tz) : $super.ap.call(this, date, tz);
};
protoOf(LunarCalendar).bp = function (date, tz) {
  var tmp;
  var containsArg = date.jb_1;
  if (!(1 <= containsArg ? containsArg <= 12 : false)) {
    tmp = true;
  } else {
    var containsArg_0 = date.ib_1;
    tmp = !(1 <= containsArg_0 ? containsArg_0 <= 30 : false);
  }
  if (tmp)
    return null;
  var a11;
  var b11;
  if (date.jb_1 < 11) {
    a11 = lunarMonth11(this, date.kb_1 - 1 | 0, tz);
    b11 = lunarMonth11(this, date.kb_1, tz);
  } else {
    a11 = lunarMonth11(this, date.kb_1, tz);
    b11 = lunarMonth11(this, date.kb_1 + 1 | 0, tz);
  }
  var k = int(this, 0.5 + (a11 - 2415021.076998695) / 29.530588853);
  var off = date.jb_1 - 11 | 0;
  if (off < 0)
    off = off + 12 | 0;
  if ((b11 - a11 | 0) > 365) {
    var leapOff = leapMonthOffset(this, a11, tz);
    var leapMonth = leapOff - 2 | 0;
    if (leapMonth < 0)
      leapMonth = leapMonth + 12 | 0;
    if (date.lb_1 && !(date.jb_1 === leapMonth))
      return null;
    if (date.lb_1 || off >= leapOff)
      off = off + 1 | 0;
  } else if (date.lb_1) {
    return null;
  }
  var monthStart = newMoonDay(this, k + off | 0, tz);
  var solar = this.yo((monthStart + date.ib_1 | 0) - 1 | 0);
  return this.ap(solar, tz).equals(date) ? solar : null;
};
protoOf(LunarCalendar).qg = function (date, tz, $super) {
  tz = tz === VOID ? 7.0 : tz;
  return $super === VOID ? this.bp(date, tz) : $super.bp.call(this, date, tz);
};
var LunarCalendar_instance;
function LunarCalendar_getInstance() {
  return LunarCalendar_instance;
}
var StarKind_CHINH_instance;
var StarKind_CAT_instance;
var StarKind_SAT_instance;
var StarKind_TRUNG_instance;
var StarKind_entriesInitialized;
function StarKind_initEntries() {
  if (StarKind_entriesInitialized)
    return Unit_instance;
  StarKind_entriesInitialized = true;
  StarKind_CHINH_instance = new StarKind('CHINH', 0);
  StarKind_CAT_instance = new StarKind('CAT', 1);
  StarKind_SAT_instance = new StarKind('SAT', 2);
  StarKind_TRUNG_instance = new StarKind('TRUNG', 3);
}
function StarKind(name, ordinal) {
  Enum.call(this, name, ordinal);
}
var Brightness_MIEU_instance;
var Brightness_VUONG_instance;
var Brightness_DAC_instance;
var Brightness_BINH_instance;
var Brightness_HAM_instance;
var Brightness_entriesInitialized;
function Brightness_initEntries() {
  if (Brightness_entriesInitialized)
    return Unit_instance;
  Brightness_entriesInitialized = true;
  Brightness_MIEU_instance = new Brightness('MIEU', 0, 'M', 'Mi\u1EBFu', 2);
  Brightness_VUONG_instance = new Brightness('VUONG', 1, 'V', 'V\u01B0\u1EE3ng', 2);
  Brightness_DAC_instance = new Brightness('DAC', 2, '\u0110', '\u0110\u1EAFc', 1);
  Brightness_BINH_instance = new Brightness('BINH', 3, 'B', 'B\xECnh', 0);
  Brightness_HAM_instance = new Brightness('HAM', 4, 'H', 'H\xE3m', -2);
}
function Brightness(name, ordinal, short, label, score) {
  Enum.call(this, name, ordinal);
  this.dg_1 = short;
  this.eg_1 = label;
  this.fg_1 = score;
}
function StarInfo(name, kind, element, meaning) {
  element = element === VOID ? null : element;
  this.li_1 = name;
  this.mi_1 = kind;
  this.ni_1 = element;
  this.oi_1 = meaning;
}
protoOf(StarInfo).cp = function (name, kind, element, meaning) {
  return new StarInfo(name, kind, element, meaning);
};
protoOf(StarInfo).dp = function (name, kind, element, meaning, $super) {
  name = name === VOID ? this.li_1 : name;
  kind = kind === VOID ? this.mi_1 : kind;
  element = element === VOID ? this.ni_1 : element;
  meaning = meaning === VOID ? this.oi_1 : meaning;
  return $super === VOID ? this.cp(name, kind, element, meaning) : $super.cp.call(this, name, kind, element, meaning);
};
protoOf(StarInfo).toString = function () {
  return 'StarInfo(name=' + this.li_1 + ', kind=' + this.mi_1.toString() + ', element=' + toString_0(this.ni_1) + ', meaning=' + this.oi_1 + ')';
};
protoOf(StarInfo).hashCode = function () {
  var result = getStringHashCode(this.li_1);
  result = imul_0(result, 31) + this.mi_1.hashCode() | 0;
  result = imul_0(result, 31) + (this.ni_1 == null ? 0 : this.ni_1.hashCode()) | 0;
  result = imul_0(result, 31) + getStringHashCode(this.oi_1) | 0;
  return result;
};
protoOf(StarInfo).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof StarInfo))
    return false;
  var tmp0_other_with_cast = other instanceof StarInfo ? other : THROW_CCE();
  if (!(this.li_1 === tmp0_other_with_cast.li_1))
    return false;
  if (!this.mi_1.equals(tmp0_other_with_cast.mi_1))
    return false;
  if (!equals(this.ni_1, tmp0_other_with_cast.ni_1))
    return false;
  if (!(this.oi_1 === tmp0_other_with_cast.oi_1))
    return false;
  return true;
};
function chinh($this, name, element, meaning) {
  return new StarInfo(name, StarKind_CHINH_getInstance(), element, meaning);
}
function cat($this, name, meaning) {
  return new StarInfo(name, StarKind_CAT_getInstance(), null, meaning);
}
function sat($this, name, meaning) {
  return new StarInfo(name, StarKind_SAT_getInstance(), null, meaning);
}
function trung($this, name, meaning) {
  return new StarInfo(name, StarKind_TRUNG_getInstance(), null, meaning);
}
function MINOR_ELEMENT$_anonymous_$put_wvbftm($this_buildMap, element, names) {
  var tmp0_iterator = split(names, [',']).g();
  while (tmp0_iterator.h()) {
    var element_0 = tmp0_iterator.i();
    // Inline function 'com.tuvi.core.Stars.MINOR_ELEMENT.<anonymous>$put.<anonymous>' call
    // Inline function 'kotlin.text.trim' call
    var tmp$ret$0 = toString_1(trim(isCharSequence(element_0) ? element_0 : THROW_CCE()));
    $this_buildMap.z2(tmp$ret$0, element);
  }
  return Unit_instance;
}
function Stars() {
  Stars_instance = this;
  this.mh_1 = 'T\u1EED Vi';
  this.nh_1 = 'Thi\xEAn C\u01A1';
  this.oh_1 = 'Th\xE1i D\u01B0\u01A1ng';
  this.ph_1 = 'V\u0169 Kh\xFAc';
  this.qh_1 = 'Thi\xEAn \u0110\u1ED3ng';
  this.rh_1 = 'Li\xEAm Trinh';
  this.sh_1 = 'Thi\xEAn Ph\u1EE7';
  this.th_1 = 'Th\xE1i \xC2m';
  this.uh_1 = 'Tham Lang';
  this.vh_1 = 'C\u1EF1 M\xF4n';
  this.wh_1 = 'Thi\xEAn T\u01B0\u1EDBng';
  this.xh_1 = 'Thi\xEAn L\u01B0\u01A1ng';
  this.yh_1 = 'Th\u1EA5t S\xE1t';
  this.zh_1 = 'Ph\xE1 Qu\xE2n';
  this.ai_1 = 'V\u0103n X\u01B0\u01A1ng';
  this.bi_1 = 'V\u0103n Kh\xFAc';
  this.ci_1 = 'T\u1EA3 Ph\xF9';
  this.di_1 = 'H\u1EEFu B\u1EADt';
  this.ei_1 = listOf_0([chinh(this, 'T\u1EED Vi', Element_THO_getInstance(), '\u0110\u1EBF tinh, ch\u1EE7 v\u1EC1 quy\u1EC1n uy, ph\xFAc th\u1ECD, kh\u1EA3 n\u0103ng l\xE3nh \u0111\u1EA1o.'), chinh(this, 'Thi\xEAn C\u01A1', Element_MOC_getInstance(), 'Thi\u1EC7n tinh, ch\u1EE7 v\u1EC1 m\u01B0u tr\xED, s\u1EF1 kh\xE9o l\xE9o v\xE0 t\xEDnh to\xE1n.'), chinh(this, 'Th\xE1i D\u01B0\u01A1ng', Element_HOA_getInstance(), 'M\u1EB7t tr\u1EDDi, ch\u1EE7 v\u1EC1 danh ti\u1EBFng, s\u1EF1 nghi\u1EC7p, cha v\xE0 ch\u1ED3ng.'), chinh(this, 'V\u0169 Kh\xFAc', Element_KIM_getInstance(), 'T\xE0i tinh, ch\u1EE7 v\u1EC1 ti\u1EC1n b\u1EA1c, s\u1EF1 c\u01B0\u01A1ng quy\u1EBFt.'), chinh(this, 'Thi\xEAn \u0110\u1ED3ng', Element_THUY_getInstance(), 'Ph\xFAc tinh, ch\u1EE7 v\u1EC1 s\u1EF1 h\u01B0\u1EDFng th\u1EE5, hi\u1EC1n h\xF2a.'), chinh(this, 'Li\xEAm Trinh', Element_HOA_getInstance(), 'T\xF9 tinh, ch\u1EE7 v\u1EC1 ph\xE1p lu\u1EADt, k\u1EF7 lu\u1EADt v\xE0 tham v\u1ECDng.'), chinh(this, 'Thi\xEAn Ph\u1EE7', Element_THO_getInstance(), 'T\xE0i kh\u1ED1 tinh, ch\u1EE7 v\u1EC1 kho ti\u1EC1n, s\u1EF1 \u1ED5n \u0111\u1ECBnh, th\u1EADn tr\u1ECDng.'), chinh(this, 'Th\xE1i \xC2m', Element_THUY_getInstance(), 'M\u1EB7t tr\u0103ng, ch\u1EE7 v\u1EC1 \u0111i\u1EC1n s\u1EA3n, t\xE0i l\u1ED9c, m\u1EB9 v\xE0 v\u1EE3.'), chinh(this, 'Tham Lang', Element_THUY_getInstance(), '\u0110\xE0o hoa tinh, ch\u1EE7 v\u1EC1 d\u1EE5c v\u1ECDng, giao ti\u1EBFp, t\xE0i n\u0103ng \u0111a d\u1EA1ng.'), chinh(this, 'C\u1EF1 M\xF4n', Element_THUY_getInstance(), '\xC1m tinh, ch\u1EE7 v\u1EC1 l\u1EDDi n\xF3i, l\xFD lu\u1EADn v\xE0 th\u1ECB phi.'), chinh(this, 'Thi\xEAn T\u01B0\u1EDBng', Element_THUY_getInstance(), '\u1EA4n tinh, ch\u1EE7 v\u1EC1 ch\xEDnh tr\u1EF1c, ngh\u0129a hi\u1EC7p, quan l\u1ED9c.'), chinh(this, 'Thi\xEAn L\u01B0\u01A1ng', Element_MOC_getInstance(), '\u1EA4m tinh, th\u1ECD tinh, ch\u1EE7 v\u1EC1 che ch\u1EDF, nh\xE2n h\u1EADu.'), chinh(this, 'Th\u1EA5t S\xE1t', Element_KIM_getInstance(), 'T\u01B0\u1EDBng tinh, ch\u1EE7 v\u1EC1 uy d\u0169ng, quy\u1EBFt li\u1EC7t, bi\u1EBFn \u0111\u1ED9ng.'), chinh(this, 'Ph\xE1 Qu\xE2n', Element_THUY_getInstance(), 'Hao tinh, ch\u1EE7 v\u1EC1 ph\xE1 c\u0169 l\u1EADp m\u1EDBi, thay \u0111\u1ED5i l\u1EDBn.'), cat(this, 'V\u0103n X\u01B0\u01A1ng', 'V\u0103n tinh: th\xF4ng minh, h\u1ECDc h\xE0nh t\u1ED1t, gi\u1ECFi v\u0103n ch\u01B0\u01A1ng, thi c\u1EED.'), cat(this, 'V\u0103n Kh\xFAc', 'V\u0103n tinh: kh\xE9o \u0103n n\xF3i, c\xF3 n\u0103ng khi\u1EBFu ngh\u1EC7 thu\u1EADt, h\u1ECDc v\u1EA5n.'), cat(this, 'T\u1EA3 Ph\xF9', 'Ph\u1EE5 tinh: \u0111\u01B0\u1EE3c qu\xFD nh\xE2n, b\u1EA1n b\xE8, \u0111\u1ED3ng nghi\u1EC7p gi\xFAp \u0111\u1EE1.'), cat(this, 'H\u1EEFu B\u1EADt', 'Ph\u1EE5 tinh: \u0111\u01B0\u1EE3c gi\xFAp \u0111\u1EE1, c\xF3 ng\u01B0\u1EDDi ph\xF2 t\xE1, r\u1ED9ng l\u01B0\u1EE3ng.'), cat(this, 'Thi\xEAn Kh\xF4i', 'Qu\xFD nh\xE2n (d\u01B0\u01A1ng): g\u1EB7p ng\u01B0\u1EDDi t\xE0i gi\u1ECFi n\xE2ng \u0111\u1EE1, c\u01A1 h\u1ED9i th\u0103ng ti\u1EBFn.'), cat(this, 'Thi\xEAn Vi\u1EC7t', 'Qu\xFD nh\xE2n (\xE2m): \u0111\u01B0\u1EE3c gi\xFAp \u0111\u1EE1 \xE2m th\u1EA7m, may m\u1EAFn thi c\u1EED.'), cat(this, 'L\u1ED9c T\u1ED3n', 'T\xE0i l\u1ED9c \u1ED5n \u0111\u1ECBnh, c\xF3 c\u1EE7a \u0111\u1EC3 d\xE0nh, t\xEDnh c\u1EA9n tr\u1ECDng.'), cat(this, 'H\xF3a L\u1ED9c', 'T\xE0i l\u1ED9c hanh th\xF4ng, thu\u1EADn l\u1EE3i v\u1EC1 ti\u1EC1n b\u1EA1c v\xE0 c\u01A1 h\u1ED9i.'), cat(this, 'H\xF3a Quy\u1EC1n', 'Quy\u1EC1n h\xE0nh, uy t\xEDn, n\u0103ng l\u1EF1c \u0111\u01B0\u1EE3c c\xF4ng nh\u1EADn.'), cat(this, 'H\xF3a Khoa', 'Danh ti\u1EBFng, h\u1ECDc v\u1EA5n, gi\u1EA3i tr\u1EEB \u0111\u01B0\u1EE3c tai h\u1ECDa nh\u1ECF.'), cat(this, 'Long Tr\xEC', 'Thanh nh\xE3, khoa danh, c\xF3 h\u1EF7 s\u1EF1.'), cat(this, 'Ph\u01B0\u1EE3ng C\xE1c', 'Thanh nh\xE3, khoa danh, c\xF3 h\u1EF7 s\u1EF1.'), cat(this, 'Tam Thai', '\u0110\u1ECBa v\u1ECB, \u0111\u01B0\u1EE3c t\xF4n tr\u1ECDng, nh\xE0 c\u1EEDa khang trang.'), cat(this, 'B\xE1t T\u1ECDa', '\u0110\u1ECBa v\u1ECB, \u0111\u01B0\u1EE3c t\xF4n tr\u1ECDng, c\xF3 ch\u1ED7 \u0111\u1EE9ng v\u1EEFng.'), cat(this, '\xC2n Quang', '\u0110\u01B0\u1EE3c \xE2n hu\u1EC7, qu\xFD nh\xE2n gi\xFAp \u0111\u1EE1, bi\u1EBFt \u01A1n ngh\u0129a.'), cat(this, 'Thi\xEAn Qu\xFD', '\u0110\u01B0\u1EE3c \xE2n hu\u1EC7, qu\xFD nh\xE2n gi\xFAp \u0111\u1EE1, c\xF3 ph\xFAc.'), cat(this, 'Thai Ph\u1EE5', 'Danh d\u1EF1, b\u1EB1ng c\u1EA5p, \u0111\u01B0\u1EE3c khen th\u01B0\u1EDFng.'), cat(this, 'Phong C\xE1o', 'Danh d\u1EF1, b\u1EB1ng c\u1EA5p, \u0111\u01B0\u1EE3c khen th\u01B0\u1EDFng.'), cat(this, 'Thi\xEAn Quan', 'Qu\xFD nh\xE2n, ph\xFAc \u0111\u1EE9c, g\u1EB7p n\u1EA1n \u0111\u01B0\u1EE3c c\u1EE9u.'), cat(this, 'Thi\xEAn Ph\xFAc', 'Ph\xFAc \u0111\u1EE9c, h\u01B0\u1EDFng ph\xFAc, g\u1EB7p n\u1EA1n \u0111\u01B0\u1EE3c c\u1EE9u.'), cat(this, 'Thi\xEAn \u0110\u1EE9c', 'Ph\xFAc tinh: gi\u1EA3i tr\u1EEB tai \u01B0\u01A1ng, t\xE2m t\xEDnh hi\u1EC1n l\xE0nh.'), cat(this, 'Nguy\u1EC7t \u0110\u1EE9c', 'Ph\xFAc tinh: gi\u1EA3i tr\u1EEB tai \u01B0\u01A1ng, t\xE2m t\xEDnh hi\u1EC1n l\xE0nh.'), cat(this, 'Gi\u1EA3i Th\u1EA7n', 'Gi\u1EA3i tr\u1EEB tai \u01B0\u01A1ng, b\u1EC7nh t\u1EADt.'), cat(this, 'Thi\xEAn Gi\u1EA3i', 'Gi\u1EA3i tr\u1EEB tai \u01B0\u01A1ng, g\u1EB7p hung h\xF3a c\xE1t.'), cat(this, '\u0110\u1ECBa Gi\u1EA3i', 'Gi\u1EA3i tr\u1EEB tai \u01B0\u01A1ng, g\u1EB7p hung h\xF3a c\xE1t.'), cat(this, 'Qu\u1ED1c \u1EA4n', 'Ch\u1EE9c v\u1ECB, quy\u1EC1n h\xE0nh, con d\u1EA5u.'), cat(this, '\u0110\u01B0\u1EDDng Ph\xF9', '\u0110\u1ECBa v\u1ECB, \u0111\u01B0\u1EE3c tr\u1ECDng d\u1EE5ng, c\xF3 nh\xE0 c\u1EEDa.'), cat(this, 'Thi\xEAn H\u1EF7', 'Vui v\u1EBB, h\u1EF7 s\u1EF1, c\u01B0\u1EDBi h\u1ECFi, sinh n\u1EDF.'), cat(this, 'H\u1ED3ng Loan', 'T\xECnh duy\xEAn, h\xF4n nh\xE2n, duy\xEAn d\xE1ng.'), cat(this, 'Thi\xEAn T\xE0i', 'T\xE0i n\u0103ng, kh\xE9o l\xE9o.'), cat(this, 'Thi\xEAn Th\u1ECD', 'Tu\u1ED5i th\u1ECD, t\xEDnh hi\u1EC1n h\xF2a.'), cat(this, 'Thanh Long', 'H\u1EF7 s\u1EF1, may m\u1EAFn, tin vui.'), cat(this, 'H\u1EF7 Th\u1EA7n', 'Vui v\u1EBB, h\u1EF7 s\u1EF1.'), cat(this, 'B\xE1c S\u0129', 'Th\xF4ng minh, hi\u1EC3u bi\u1EBFt.'), cat(this, 'Long \u0110\u1EE9c', 'Ph\xFAc tinh, h\xF3a gi\u1EA3i tai \u01B0\u01A1ng nh\u1ECF.'), cat(this, 'Ph\xFAc \u0110\u1EE9c', 'Ph\xFAc tinh, h\xF3a gi\u1EA3i tai \u01B0\u01A1ng nh\u1ECF.'), cat(this, 'Thi\xEAn Tr\xF9', 'L\u1ED9c \u0103n u\u1ED1ng, \u0111\u01B0\u1EE3c h\u01B0\u1EDFng ph\xFAc l\u1ED9c, kh\xE9o n\u1EA5u n\u01B0\u1EDBng.'), cat(this, 'LN V\u0103n Tinh', 'L\u01B0u Ni\xEAn V\u0103n Tinh: v\u0103n ch\u01B0\u01A1ng, h\u1ECDc h\xE0nh, thi c\u1EED thu\u1EADn l\u1EE3i.'), sat(this, 'K\xECnh D\u01B0\u01A1ng', 'Hung tinh: c\u01B0\u01A1ng c\u01B0\u1EDDng, n\xF3ng n\u1EA3y, d\u1EC5 va ch\u1EA1m, tai n\u1EA1n, ph\u1EABu thu\u1EADt.'), sat(this, '\u0110\xE0 La', 'Hung tinh: tr\xEC tr\u1EC7, d\xE2y d\u01B0a, ch\u1EADm tr\u1EC5, ng\u1EA5m ng\u1EA7m.'), sat(this, 'H\u1ECFa Tinh', 'Hung tinh: n\xF3ng n\u1EA3y, bi\u1EBFn \u0111\u1ED9ng b\u1EA5t ng\u1EDD, hao t\u1ED5n.'), sat(this, 'Linh Tinh', 'Hung tinh: \xE2m th\u1EA7m, b\u1EA5t ng\u1EDD, bu\u1ED3n phi\u1EC1n.'), sat(this, '\u0110\u1ECBa Kh\xF4ng', 'Hung tinh: hao t\xE1n, m\u1EA5t m\xE1t, \xFD t\u01B0\u1EDFng kh\xE1c th\u01B0\u1EDDng.'), sat(this, '\u0110\u1ECBa Ki\u1EBFp', 'Hung tinh: ph\xE1 t\xE1n, tr\u1EAFc tr\u1EDF, tai bay v\u1EA1 gi\xF3.'), sat(this, 'H\xF3a K\u1EF5', 'Tr\u1EDF ng\u1EA1i, th\u1ECB phi, ghen gh\xE9t, bu\u1ED3n phi\u1EC1n.'), sat(this, 'Thi\xEAn H\xECnh', 'K\u1EF7 lu\u1EADt, ph\xE1p lu\u1EADt, ki\u1EC7n t\u1EE5ng, ph\u1EABu thu\u1EADt.'), sat(this, 'Ki\u1EBFp S\xE1t', 'Tai h\u1ECDa b\u1EA5t ng\u1EDD, m\u1EA5t m\xE1t.'), sat(this, 'Ph\xE1 To\xE1i', 'Hao t\u1ED5n, \u0111\u1ED5 v\u1EE1.'), sat(this, 'L\u01B0u H\xE0', 'Tai n\u1EA1n s\xF4ng n\u01B0\u1EDBc, xe c\u1ED9, m\xE1u huy\u1EBFt.'), sat(this, 'Thi\xEAn Kh\u1ED1c', 'Bu\u1ED3n phi\u1EC1n, lo \xE2u, n\u01B0\u1EDBc m\u1EAFt.'), sat(this, 'Thi\xEAn H\u01B0', 'H\u01B0 hao, lo \xE2u, ch\xE1n n\u1EA3n.'), sat(this, 'Tang M\xF4n', 'Tang t\xF3c, bu\u1ED3n phi\u1EC1n.'), sat(this, 'B\u1EA1ch H\u1ED5', 'Tai n\u1EA1n, m\xE1u huy\u1EBFt, tang t\xF3c.'), sat(this, '\u0110i\u1EBFu Kh\xE1ch', 'Tang t\xF3c, th\u1ECB phi.'), sat(this, 'Quan Ph\xF9', 'Ki\u1EC7n t\u1EE5ng, gi\u1EA5y t\u1EDD, ph\xE1p l\xFD.'), sat(this, 'Quan Ph\u1EE7', 'Ki\u1EC7n t\u1EE5ng, th\u1ECB phi.'), sat(this, 'Tu\u1EBF Ph\xE1', 'Ph\xE1 ho\u1EA1i, ngang ng\u1EA1nh.'), sat(this, 'Ti\u1EC3u Hao', 'Hao t\xE1n ti\u1EC1n b\u1EA1c nh\u1ECF.'), sat(this, '\u0110\u1EA1i Hao', 'Hao t\xE1n ti\u1EC1n b\u1EA1c l\u1EDBn.'), sat(this, 'B\u1EC7nh Ph\xF9', 'B\u1EC7nh t\u1EADt.'), sat(this, 'Ph\u1EE5c Binh', 'B\u1ECB \xE1m h\u1EA1i, ti\u1EC3u nh\xE2n.'), sat(this, 'Thi\xEAn Th\u01B0\u01A1ng', 'Hao t\u1ED5n, bu\u1ED3n phi\u1EC1n (quan tr\u1ECDng khi x\xE9t h\u1EA1n).'), sat(this, 'Thi\xEAn S\u1EE9', 'Tai \u01B0\u01A1ng, tang t\xF3c (quan tr\u1ECDng khi x\xE9t h\u1EA1n).'), sat(this, 'C\xF4 Th\u1EA7n', 'C\xF4 \u0111\u01A1n, \xEDt \u0111\u01B0\u1EE3c gi\xFAp \u0111\u1EE1 (n\u1EB7ng v\u1EDBi nam).'), sat(this, 'Qu\u1EA3 T\xFA', 'C\xF4 \u0111\u01A1n, \xEDt \u0111\u01B0\u1EE3c gi\xFAp \u0111\u1EE1 (n\u1EB7ng v\u1EDBi n\u1EEF).'), sat(this, 'Thi\xEAn Ri\xEAu', '\u0110a t\xECnh, ham vui, d\u1EC5 m\u1EAFc tai ti\u1EBFng.'), sat(this, 'Thi\xEAn La', 'Tr\xF3i bu\u1ED9c, b\u1EBF t\u1EAFc.'), sat(this, '\u0110\u1ECBa V\xF5ng', 'Tr\xF3i bu\u1ED9c, b\u1EBF t\u1EAFc.'), trung(this, 'Thi\xEAn M\xE3', 'Di chuy\u1EC3n, thay \u0111\u1ED5i, n\u0103ng \u0111\u1ED9ng, \u0111i xa.'), trung(this, '\u0110\xE0o Hoa', 'Duy\xEAn d\xE1ng, h\u1EA5p d\u1EABn, t\xECnh duy\xEAn.'), trung(this, 'Hoa C\xE1i', 'Thanh cao, t\u1EF1 tin, \u01B0a t\xF4n gi\xE1o, ngh\u1EC7 thu\u1EADt.'), trung(this, 'Thi\xEAn Y', 'Y d\u01B0\u1EE3c, ch\u1EEFa b\u1EC7nh.'), trung(this, '\u0110\u1EA9u Qu\xE2n', 'Nghi\xEAm kh\u1EAFc, c\xF4 \u0111\u1ED9c, c\u1EA9n tr\u1ECDng.'), trung(this, 'Thi\xEAn Kh\xF4ng', 'H\u01B0 kh\xF4ng, m\u01B0u m\xF4, \xFD t\u01B0\u1EDFng vi\u1EC3n v\xF4ng.'), trung(this, 'Th\xE1i Tu\u1EBF', 'L\u1EDDi n\xF3i, uy quy\u1EC1n, th\u1ECB phi.'), trung(this, 'Thi\u1EBFu D\u01B0\u01A1ng', 'Th\xF4ng minh, vui v\u1EBB.'), trung(this, 'Thi\u1EBFu \xC2m', 'Hi\u1EC1n h\xF2a, k\xEDn \u0111\xE1o.'), trung(this, 'T\u1EED Ph\xF9', 'Bu\u1ED3n phi\u1EC1n nh\u1EB9.'), trung(this, 'Tr\u1EF1c Ph\xF9', 'Ngay th\u1EB3ng, c\u01B0\u01A1ng tr\u1EF1c.'), trung(this, 'L\u1EF1c S\u0129', 'S\u1EE9c m\u1EA1nh, quy\u1EC1n l\u1EF1c.'), trung(this, 'T\u01B0\u1EDBng Qu\xE2n', 'Uy d\u0169ng, oai phong.'), trung(this, 'T\u1EA5u Th\u01B0', 'V\u0103n th\u01B0, gi\u1EA5y t\u1EDD, \u0103n n\xF3i.'), trung(this, 'Phi Li\xEAm', 'Nhanh nh\u1EB9n, c\xF4 \u0111\u1ED9c.')]);
  var tmp = this;
  // Inline function 'kotlin.collections.buildMap' call
  // Inline function 'kotlin.contracts.contract' call
  // Inline function 'kotlin.collections.buildMapInternal' call
  // Inline function 'kotlin.apply' call
  var this_0 = LinkedHashMap_init_$Create$();
  // Inline function 'kotlin.contracts.contract' call
  // Inline function 'com.tuvi.core.Stars.MINOR_ELEMENT.<anonymous>' call
  MINOR_ELEMENT$_anonymous_$put_wvbftm(this_0, Element_KIM_getInstance(), 'V\u0103n X\u01B0\u01A1ng, K\xECnh D\u01B0\u01A1ng, \u0110\xE0 La, Thi\xEAn Kh\u1ED1c, Thai Ph\u1EE5, Hoa C\xE1i, T\u1EA5u Th\u01B0, T\u1EED Ph\xF9, B\u1EA1ch H\u1ED5, Tr\u1EF1c Ph\xF9');
  MINOR_ELEMENT$_anonymous_$put_wvbftm(this_0, Element_MOC_getInstance(), 'H\xF3a L\u1ED9c, H\xF3a Quy\u1EC1n, \u0110\xE0o Hoa, B\xE1t T\u1ECDa, \xC2n Quang, Ph\u01B0\u1EE3ng C\xE1c, Gi\u1EA3i Th\u1EA7n, T\u01B0\u1EDBng Qu\xE2n, Tang M\xF4n, \u0110\u01B0\u1EDDng Ph\xF9');
  MINOR_ELEMENT$_anonymous_$put_wvbftm(this_0, Element_THUY_getInstance(), 'H\u1EEFu B\u1EADt, V\u0103n Kh\xFAc, H\xF3a Khoa, H\xF3a K\u1EF5, Thi\xEAn H\u01B0, Thi\xEAn Ri\xEAu, Thi\xEAn Y, H\u1ED3ng Loan, Thi\xEAn H\u1EF7, Tam Thai, Thi\xEAn S\u1EE9, Long Tr\xEC, Long \u0110\u1EE9c, L\u01B0u H\xE0, B\xE1c S\u0129, Thanh Long, Thi\u1EBFu \xC2m');
  MINOR_ELEMENT$_anonymous_$put_wvbftm(this_0, Element_HOA_getInstance(), 'Thi\xEAn Kh\xF4i, Thi\xEAn Vi\u1EC7t, Thi\xEAn M\xE3, H\u1ECFa Tinh, Linh Tinh, \u0110\u1ECBa Kh\xF4ng, \u0110\u1ECBa Ki\u1EBFp, Thi\xEAn H\xECnh, Thi\xEAn Quan, Thi\xEAn Gi\u1EA3i, Thi\xEAn \u0110\u1EE9c, Nguy\u1EC7t \u0110\u1EE9c, Thi\xEAn Kh\xF4ng, Ki\u1EBFp S\xE1t, \u0110\u1EA9u Qu\xE2n, Ph\xE1 To\xE1i, L\u1EF1c S\u0129, Ti\u1EC3u Hao, Phi Li\xEAm, H\u1EF7 Th\u1EA7n, \u0110\u1EA1i Hao, Ph\u1EE5c Binh, Quan Ph\u1EE7, Th\xE1i Tu\u1EBF, Thi\u1EBFu D\u01B0\u01A1ng, Quan Ph\xF9, Tu\u1EBF Ph\xE1, \u0110i\u1EBFu Kh\xE1ch, LN V\u0103n Tinh');
  MINOR_ELEMENT$_anonymous_$put_wvbftm(this_0, Element_THO_getInstance(), 'T\u1EA3 Ph\xF9, L\u1ED9c T\u1ED3n, Phong C\xE1o, Thi\xEAn Qu\xFD, Thi\xEAn Ph\xFAc, Thi\xEAn T\xE0i, Thi\xEAn Th\u1ECD, Thi\xEAn Th\u01B0\u01A1ng, Thi\xEAn La, \u0110\u1ECBa V\xF5ng, C\xF4 Th\u1EA7n, Qu\u1EA3 T\xFA, \u0110\u1ECBa Gi\u1EA3i, Ph\xFAc \u0110\u1EE9c, Qu\u1ED1c \u1EA4n, B\u1EC7nh Ph\xF9, Thi\xEAn Tr\xF9');
  tmp.fi_1 = this_0.z5();
  var tmp_0 = this;
  // Inline function 'kotlin.collections.associateBy' call
  // Inline function 'kotlin.collections.map' call
  var this_1 = this.ei_1;
  // Inline function 'kotlin.collections.mapTo' call
  var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_1, 10));
  var tmp0_iterator = this_1.g();
  while (tmp0_iterator.h()) {
    var item = tmp0_iterator.i();
    // Inline function 'com.tuvi.core.Stars.BY_NAME.<anonymous>' call
    var tmp$ret$3 = item.ni_1 == null ? item.dp(VOID, VOID, Stars_getInstance().fi_1.l1(item.li_1)) : item;
    destination.e(tmp$ret$3);
  }
  var capacity = coerceAtLeast(mapCapacity(collectionSizeOrDefault(destination, 10)), 16);
  // Inline function 'kotlin.collections.associateByTo' call
  var destination_0 = LinkedHashMap_init_$Create$_0(capacity);
  var tmp0_iterator_0 = destination.g();
  while (tmp0_iterator_0.h()) {
    var element = tmp0_iterator_0.i();
    // Inline function 'com.tuvi.core.Stars.BY_NAME.<anonymous>' call
    var tmp$ret$6 = element.li_1;
    destination_0.z2(tmp$ret$6, element);
  }
  tmp_0.gi_1 = destination_0;
  this.hi_1 = mapOf([to('K\xECnh D\u01B0\u01A1ng', 'H\u0110-H\u0110-H\u0110-H\u0110-'), to('\u0110\xE0 La', '-\u0110H-\u0110H-\u0110H-\u0110H'), to('\u0110\u1ECBa Kh\xF4ng', 'HH\u0110HH\u0110HH\u0110HH\u0110'), to('\u0110\u1ECBa Ki\u1EBFp', 'HH\u0110HH\u0110HH\u0110HH\u0110'), to('H\u1ECFa Tinh', 'HH\u0110\u0110\u0110\u0110\u0110HHHHH'), to('Linh Tinh', 'HH\u0110\u0110\u0110\u0110\u0110HHHHH'), to('V\u0103n X\u01B0\u01A1ng', 'H\u0110H-\u0110\u0110H\u0110H-\u0110\u0110'), to('V\u0103n Kh\xFAc', 'H\u0110H-\u0110\u0110H\u0110H-\u0110\u0110')]);
  this.ii_1 = listOf_0(['T\u1EED Vi', 'Thi\xEAn C\u01A1', 'Th\xE1i D\u01B0\u01A1ng', 'V\u0169 Kh\xFAc', 'Thi\xEAn \u0110\u1ED3ng', 'Li\xEAm Trinh', 'Thi\xEAn Ph\u1EE7', 'Th\xE1i \xC2m', 'Tham Lang', 'C\u1EF1 M\xF4n', 'Thi\xEAn T\u01B0\u1EDBng', 'Thi\xEAn L\u01B0\u01A1ng', 'Th\u1EA5t S\xE1t', 'Ph\xE1 Qu\xE2n']);
  this.ji_1 = mapOf([to('T\u1EED Vi', 'B\u0110MBVMM\u0110MBVB'), to('Thi\xEAn C\u01A1', '\u0110\u0110HMMV\u0110\u0110VMMH'), to('Th\xE1i D\u01B0\u01A1ng', 'H\u0110VVVMM\u0110HHHH'), to('V\u0169 Kh\xFAc', 'VMV\u0110MHVMV\u0110MH'), to('Thi\xEAn \u0110\u1ED3ng', 'VHM\u0110H\u0110HHMHH\u0110'), to('Li\xEAm Trinh', 'V\u0110VHMHV\u0110VHMH'), to('Thi\xEAn Ph\u1EE7', 'M\u0110MBV\u0110M\u0110MBV\u0110'), to('Th\xE1i \xC2m', 'V\u0110HHHHH\u0110VMMM'), to('Tham Lang', 'HM\u0110HVHHM\u0110HVH'), to('C\u1EF1 M\xF4n', 'VHVMHHVH\u0110MH\u0110'), to('Thi\xEAn T\u01B0\u1EDBng', 'V\u0110MHV\u0110V\u0110MHV\u0110'), to('Thi\xEAn L\u01B0\u01A1ng', 'V\u0110VVMHM\u0110VHMH'), to('Th\u1EA5t S\xE1t', 'M\u0110MHHVM\u0110MHHV'), to('Ph\xE1 Qu\xE2n', 'MVHH\u0110HMVHH\u0110H')]);
}
protoOf(Stars).ki = function (name) {
  var tmp0_elvis_lhs = this.gi_1.l1(removePrefix(name, 'L. '));
  return tmp0_elvis_lhs == null ? new StarInfo(name, StarKind_TRUNG_getInstance(), null, '') : tmp0_elvis_lhs;
};
protoOf(Stars).ep = function (name, chi) {
  var tmp0_elvis_lhs = this.ji_1.l1(name);
  var tmp1_elvis_lhs = tmp0_elvis_lhs == null ? this.hi_1.l1(name) : tmp0_elvis_lhs;
  var tmp;
  if (tmp1_elvis_lhs == null) {
    return null;
  } else {
    tmp = tmp1_elvis_lhs;
  }
  var row = tmp;
  var tmp2_subject = charSequenceGet(row, chi);
  return tmp2_subject === _Char___init__impl__6a9atx(45) ? null : tmp2_subject === _Char___init__impl__6a9atx(77) ? Brightness_MIEU_getInstance() : tmp2_subject === _Char___init__impl__6a9atx(86) ? Brightness_VUONG_getInstance() : tmp2_subject === _Char___init__impl__6a9atx(272) ? Brightness_DAC_getInstance() : tmp2_subject === _Char___init__impl__6a9atx(66) ? Brightness_BINH_getInstance() : Brightness_HAM_getInstance();
};
var Stars_instance;
function Stars_getInstance() {
  if (Stars_instance == null)
    new Stars();
  return Stars_instance;
}
function StarKind_CHINH_getInstance() {
  StarKind_initEntries();
  return StarKind_CHINH_instance;
}
function StarKind_CAT_getInstance() {
  StarKind_initEntries();
  return StarKind_CAT_instance;
}
function StarKind_SAT_getInstance() {
  StarKind_initEntries();
  return StarKind_SAT_instance;
}
function StarKind_TRUNG_getInstance() {
  StarKind_initEntries();
  return StarKind_TRUNG_instance;
}
function Brightness_MIEU_getInstance() {
  Brightness_initEntries();
  return Brightness_MIEU_instance;
}
function Brightness_VUONG_getInstance() {
  Brightness_initEntries();
  return Brightness_VUONG_instance;
}
function Brightness_DAC_getInstance() {
  Brightness_initEntries();
  return Brightness_DAC_instance;
}
function Brightness_BINH_getInstance() {
  Brightness_initEntries();
  return Brightness_BINH_instance;
}
function Brightness_HAM_getInstance() {
  Brightness_initEntries();
  return Brightness_HAM_instance;
}
function sortKey($this, star) {
  return star.xe_1 ? 4 : star.ag().equals(StarKind_CHINH_getInstance()) ? 0 : startsWith(star.ve_1, 'H\xF3a ') ? 1 : star.ag().equals(StarKind_CAT_getInstance()) ? 2 : 3;
}
function sam$kotlin_Comparator$0_0(function_0) {
  this.fp_1 = function_0;
}
protoOf(sam$kotlin_Comparator$0_0).tn = function (a, b) {
  return this.fp_1(a, b);
};
protoOf(sam$kotlin_Comparator$0_0).compare = function (a, b) {
  return this.tn(a, b);
};
protoOf(sam$kotlin_Comparator$0_0).e2 = function () {
  return this.fp_1;
};
protoOf(sam$kotlin_Comparator$0_0).equals = function (other) {
  var tmp;
  if (!(other == null) ? isInterface(other, Comparator) : false) {
    var tmp_0;
    if (!(other == null) ? isInterface(other, FunctionAdapter) : false) {
      tmp_0 = equals(this.e2(), other.e2());
    } else {
      tmp_0 = false;
    }
    tmp = tmp_0;
  } else {
    tmp = false;
  }
  return tmp;
};
protoOf(sam$kotlin_Comparator$0_0).hashCode = function () {
  return hashCode(this.e2());
};
function build$add(stars, pos, name, luu) {
  var p = CanChi_getInstance().mb(pos);
  stars[p].e(new PlacedStar(luu ? 'L. ' + name : name, luu ? null : Stars_getInstance().ep(name, p), luu));
}
function build$add$default(stars, pos, name, luu, $super) {
  luu = luu === VOID ? false : luu;
  return build$add(stars, pos, name, luu);
}
function build$posOf(stars, name) {
  var tmp$ret$3;
  $l$block_1: {
    // Inline function 'kotlin.collections.indexOfFirst' call
    var inductionVariable = 0;
    var last = stars.length - 1 | 0;
    if (inductionVariable <= last)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        // Inline function 'com.tuvi.core.TuViCalculator.build.posOf.<anonymous>' call
        var list = stars[index];
        var tmp$ret$0;
        $l$block_0: {
          // Inline function 'kotlin.collections.any' call
          var tmp;
          if (isInterface(list, Collection)) {
            tmp = list.l();
          } else {
            tmp = false;
          }
          if (tmp) {
            tmp$ret$0 = false;
            break $l$block_0;
          }
          var tmp0_iterator = list.g();
          while (tmp0_iterator.h()) {
            var element = tmp0_iterator.i();
            // Inline function 'com.tuvi.core.TuViCalculator.build.posOf.<anonymous>.<anonymous>' call
            if (element.ve_1 === name) {
              tmp$ret$0 = true;
              break $l$block_0;
            }
          }
          tmp$ret$0 = false;
        }
        if (tmp$ret$0) {
          tmp$ret$3 = index;
          break $l$block_1;
        }
      }
       while (inductionVariable <= last);
    tmp$ret$3 = -1;
  }
  return tmp$ret$3;
}
function build$palaceCan(canDan, chi) {
  return CanChi_getInstance().va(canDan + CanChi_getInstance().mb(chi - 2 | 0) | 0, 10);
}
function TuViCalculator$build$lambda(a, b) {
  // Inline function 'kotlin.comparisons.compareValuesBy' call
  // Inline function 'com.tuvi.core.TuViCalculator.build.<anonymous>.<anonymous>' call
  var tmp = sortKey(TuViCalculator_getInstance(), a);
  // Inline function 'com.tuvi.core.TuViCalculator.build.<anonymous>.<anonymous>' call
  var tmp$ret$1 = sortKey(TuViCalculator_getInstance(), b);
  return compareValues(tmp, tmp$ret$1);
}
function TuViCalculator() {
  TuViCalculator_instance = this;
  this.yd_1 = listOf_0(['M\u1EC7nh', 'Ph\u1EE5 M\u1EABu', 'Ph\xFAc \u0110\u1EE9c', '\u0110i\u1EC1n Tr\u1EA1ch', 'Quan L\u1ED9c', 'N\xF4 B\u1ED9c', 'Thi\xEAn Di', 'T\u1EADt \xC1ch', 'T\xE0i B\u1EA1ch', 'T\u1EED T\u1EE9c', 'Phu Th\xEA', 'Huynh \u0110\u1EC7']);
  this.zd_1 = listOf_0(['Tr\xE0ng Sinh', 'M\u1ED9c D\u1EE5c', 'Quan \u0110\u1EDBi', 'L\xE2m Quan', '\u0110\u1EBF V\u01B0\u1EE3ng', 'Suy', 'B\u1EC7nh', 'T\u1EED', 'M\u1ED9', 'Tuy\u1EC7t', 'Thai', 'D\u01B0\u1EE1ng']);
  this.ae_1 = listOf_0(['B\xE1c S\u0129', 'L\u1EF1c S\u0129', 'Thanh Long', 'Ti\u1EC3u Hao', 'T\u01B0\u1EDBng Qu\xE2n', 'T\u1EA5u Th\u01B0', 'Phi Li\xEAm', 'H\u1EF7 Th\u1EA7n', 'B\u1EC7nh Ph\xF9', '\u0110\u1EA1i Hao', 'Ph\u1EE5c Binh', 'Quan Ph\u1EE7']);
  this.be_1 = listOf_0(['Th\xE1i Tu\u1EBF', 'Thi\u1EBFu D\u01B0\u01A1ng', 'Tang M\xF4n', 'Thi\u1EBFu \xC2m', 'Quan Ph\xF9', 'T\u1EED Ph\xF9', 'Tu\u1EBF Ph\xE1', 'Long \u0110\u1EE9c', 'B\u1EA1ch H\u1ED5', 'Ph\xFAc \u0110\u1EE9c', '\u0110i\u1EBFu Kh\xE1ch', 'Tr\u1EF1c Ph\xF9']);
  var tmp = this;
  // Inline function 'kotlin.intArrayOf' call
  tmp.ce_1 = new Int32Array([2, 3, 5, 6, 5, 6, 8, 9, 11, 0]);
  var tmp_0 = this;
  // Inline function 'kotlin.intArrayOf' call
  tmp_0.de_1 = new Int32Array([1, 0, 11, 11, 1, 0, 6, 6, 3, 3]);
  var tmp_1 = this;
  // Inline function 'kotlin.intArrayOf' call
  tmp_1.ee_1 = new Int32Array([7, 8, 9, 9, 7, 8, 2, 2, 5, 5]);
  var tmp_2 = this;
  // Inline function 'kotlin.intArrayOf' call
  tmp_2.fe_1 = new Int32Array([7, 4, 5, 2, 3, 9, 11, 9, 10, 6]);
  var tmp_3 = this;
  // Inline function 'kotlin.intArrayOf' call
  tmp_3.ge_1 = new Int32Array([9, 8, 0, 11, 3, 2, 6, 5, 6, 5]);
  var tmp_4 = this;
  // Inline function 'kotlin.intArrayOf' call
  tmp_4.he_1 = new Int32Array([9, 10, 7, 8, 5, 6, 4, 3, 11, 2]);
  var tmp_5 = this;
  // Inline function 'kotlin.intArrayOf' call
  tmp_5.ie_1 = new Int32Array([5, 6, 0, 5, 6, 8, 2, 6, 9, 10]);
  this.je_1 = listOf_0([listOf_0(['Li\xEAm Trinh', 'Ph\xE1 Qu\xE2n', 'V\u0169 Kh\xFAc', 'Th\xE1i D\u01B0\u01A1ng']), listOf_0(['Thi\xEAn C\u01A1', 'Thi\xEAn L\u01B0\u01A1ng', 'T\u1EED Vi', 'Th\xE1i \xC2m']), listOf_0(['Thi\xEAn \u0110\u1ED3ng', 'Thi\xEAn C\u01A1', 'V\u0103n X\u01B0\u01A1ng', 'Li\xEAm Trinh']), listOf_0(['Th\xE1i \xC2m', 'Thi\xEAn \u0110\u1ED3ng', 'Thi\xEAn C\u01A1', 'C\u1EF1 M\xF4n']), listOf_0(['Tham Lang', 'Th\xE1i \xC2m', 'H\u1EEFu B\u1EADt', 'Thi\xEAn C\u01A1']), listOf_0(['V\u0169 Kh\xFAc', 'Tham Lang', 'Thi\xEAn L\u01B0\u01A1ng', 'V\u0103n Kh\xFAc']), listOf_0(['Th\xE1i D\u01B0\u01A1ng', 'V\u0169 Kh\xFAc', 'Th\xE1i \xC2m', 'Thi\xEAn \u0110\u1ED3ng']), listOf_0(['C\u1EF1 M\xF4n', 'Th\xE1i D\u01B0\u01A1ng', 'V\u0103n Kh\xFAc', 'V\u0103n X\u01B0\u01A1ng']), listOf_0(['Thi\xEAn L\u01B0\u01A1ng', 'T\u1EED Vi', 'T\u1EA3 Ph\xF9', 'V\u0169 Kh\xFAc']), listOf_0(['Ph\xE1 Qu\xE2n', 'C\u1EF1 M\xF4n', 'Th\xE1i \xC2m', 'Tham Lang'])]);
  this.ke_1 = listOf_0(['H\xF3a L\u1ED9c', 'H\xF3a Quy\u1EC1n', 'H\xF3a Khoa', 'H\xF3a K\u1EF5']);
  var tmp_6 = this;
  // Inline function 'kotlin.intArrayOf' call
  tmp_6.le_1 = new Int32Array([2, 11, 8, 5]);
  var tmp_7 = this;
  // Inline function 'kotlin.intArrayOf' call
  tmp_7.me_1 = new Int32Array([9, 6, 3, 0]);
  var tmp_8 = this;
  // Inline function 'kotlin.intArrayOf' call
  tmp_8.ne_1 = new Int32Array([4, 1, 10, 7]);
  var tmp_9 = this;
  // Inline function 'kotlin.intArrayOf' call
  tmp_9.oe_1 = new Int32Array([5, 2, 11, 8]);
  var tmp_10 = this;
  // Inline function 'kotlin.intArrayOf' call
  tmp_10.pe_1 = new Int32Array([10, 7, 4, 1]);
  var tmp_11 = this;
  // Inline function 'kotlin.intArrayOf' call
  tmp_11.qe_1 = new Int32Array([2, 3, 1, 9]);
  var tmp_12 = this;
  // Inline function 'kotlin.intArrayOf' call
  tmp_12.re_1 = new Int32Array([10, 10, 3, 10]);
  this.se_1 = listOf_0(['Tham Lang', 'C\u1EF1 M\xF4n', 'L\u1ED9c T\u1ED3n', 'V\u0103n Kh\xFAc', 'Li\xEAm Trinh', 'V\u0169 Kh\xFAc', 'Ph\xE1 Qu\xE2n', 'V\u0169 Kh\xFAc', 'Li\xEAm Trinh', 'V\u0103n Kh\xFAc', 'L\u1ED9c T\u1ED3n', 'C\u1EF1 M\xF4n']);
  this.te_1 = listOf_0(['Linh Tinh', 'Thi\xEAn T\u01B0\u1EDBng', 'Thi\xEAn L\u01B0\u01A1ng', 'Thi\xEAn \u0110\u1ED3ng', 'V\u0103n X\u01B0\u01A1ng', 'Thi\xEAn C\u01A1', 'H\u1ECFa Tinh', 'Thi\xEAn T\u01B0\u1EDBng', 'Thi\xEAn L\u01B0\u01A1ng', 'Thi\xEAn \u0110\u1ED3ng', 'V\u0103n X\u01B0\u01A1ng', 'Thi\xEAn C\u01A1']);
}
protoOf(TuViCalculator).gp = function (cuc, day) {
  var k = 0;
  while (!(((day + k | 0) % cuc | 0) === 0)) {
    k = k + 1 | 0;
  }
  var base = (2 + ((day + k | 0) / cuc | 0) | 0) - 1 | 0;
  return CanChi_getInstance().mb((k % 2 | 0) === 0 ? base + k | 0 : base - k | 0);
};
protoOf(TuViCalculator).ng = function (input) {
  var lunar = LunarCalendar_instance.fb(input.tg_1);
  var jd = LunarCalendar_instance.eb(input.tg_1.bb_1, input.tg_1.cb_1, input.tg_1.db_1);
  var yCan = CanChi_getInstance().yb(lunar.kb_1);
  var yChi = CanChi_getInstance().zb(lunar.kb_1);
  var month = lunar.jb_1;
  var day = lunar.ib_1;
  var h = input.ug_1;
  var male = input.sg_1.equals(Gender_NAM_getInstance());
  var yang = CanChi_getInstance().bc(yCan);
  var thuan = yang === male;
  var dir = thuan ? 1 : -1;
  var group = yChi % 4 | 0;
  var tmp = 0;
  // Inline function 'kotlin.arrayOfNulls' call
  var tmp_0 = fillArrayVal(Array(12), null);
  while (tmp < 12) {
    // Inline function 'kotlin.collections.mutableListOf' call
    tmp_0[tmp] = ArrayList_init_$Create$();
    tmp = tmp + 1 | 0;
  }
  var stars = tmp_0;
  var menh = CanChi_getInstance().mb((2 + (month - 1 | 0) | 0) - h | 0);
  var than = CanChi_getInstance().mb((2 + (month - 1 | 0) | 0) + h | 0);
  var canDan = CanChi_getInstance().va(imul_0(yCan % 5 | 0, 2) + 2 | 0, 10);
  var cuc = Companion_instance_11.hp(CanChi_getInstance().cc(build$palaceCan(canDan, menh), menh).xb_1);
  var tuVi = this.gp(cuc.cf_1, day);
  build$add$default(stars, tuVi, 'T\u1EED Vi');
  build$add$default(stars, tuVi - 1 | 0, 'Thi\xEAn C\u01A1');
  build$add$default(stars, tuVi - 3 | 0, 'Th\xE1i D\u01B0\u01A1ng');
  build$add$default(stars, tuVi - 4 | 0, 'V\u0169 Kh\xFAc');
  build$add$default(stars, tuVi - 5 | 0, 'Thi\xEAn \u0110\u1ED3ng');
  build$add$default(stars, tuVi - 8 | 0, 'Li\xEAm Trinh');
  var phu = CanChi_getInstance().mb(4 - tuVi | 0);
  build$add$default(stars, phu, 'Thi\xEAn Ph\u1EE7');
  build$add$default(stars, phu + 1 | 0, 'Th\xE1i \xC2m');
  build$add$default(stars, phu + 2 | 0, 'Tham Lang');
  build$add$default(stars, phu + 3 | 0, 'C\u1EF1 M\xF4n');
  build$add$default(stars, phu + 4 | 0, 'Thi\xEAn T\u01B0\u1EDBng');
  build$add$default(stars, phu + 5 | 0, 'Thi\xEAn L\u01B0\u01A1ng');
  build$add$default(stars, phu + 6 | 0, 'Th\u1EA5t S\xE1t');
  build$add$default(stars, phu + 10 | 0, 'Ph\xE1 Qu\xE2n');
  var xuong = CanChi_getInstance().mb(10 - h | 0);
  var khuc = CanChi_getInstance().mb(4 + h | 0);
  build$add$default(stars, xuong, 'V\u0103n X\u01B0\u01A1ng');
  build$add$default(stars, khuc, 'V\u0103n Kh\xFAc');
  build$add$default(stars, 11 + h | 0, '\u0110\u1ECBa Ki\u1EBFp');
  build$add$default(stars, 11 - h | 0, '\u0110\u1ECBa Kh\xF4ng');
  build$add$default(stars, khuc + 2 | 0, 'Thai Ph\u1EE5');
  build$add$default(stars, khuc - 2 | 0, 'Phong C\xE1o');
  var ta = CanChi_getInstance().mb((4 + month | 0) - 1 | 0);
  var huu = CanChi_getInstance().mb(10 - (month - 1 | 0) | 0);
  build$add$default(stars, ta, 'T\u1EA3 Ph\xF9');
  build$add$default(stars, huu, 'H\u1EEFu B\u1EADt');
  build$add$default(stars, (9 + month | 0) - 1 | 0, 'Thi\xEAn H\xECnh');
  build$add$default(stars, (1 + month | 0) - 1 | 0, 'Thi\xEAn Ri\xEAu');
  build$add$default(stars, (1 + month | 0) - 1 | 0, 'Thi\xEAn Y');
  build$add$default(stars, (8 + month | 0) - 1 | 0, 'Thi\xEAn Gi\u1EA3i');
  build$add$default(stars, (7 + month | 0) - 1 | 0, '\u0110\u1ECBa Gi\u1EA3i');
  build$add$default(stars, (ta + day | 0) - 1 | 0, 'Tam Thai');
  build$add$default(stars, huu - (day - 1 | 0) | 0, 'B\xE1t T\u1ECDa');
  build$add$default(stars, (xuong + day | 0) - 2 | 0, '\xC2n Quang');
  build$add$default(stars, (khuc - day | 0) + 2 | 0, 'Thi\xEAn Qu\xFD');
  var locTon = this.ce_1[yCan];
  build$add$default(stars, locTon, 'L\u1ED9c T\u1ED3n');
  build$add$default(stars, locTon + 1 | 0, 'K\xECnh D\u01B0\u01A1ng');
  build$add$default(stars, locTon - 1 | 0, '\u0110\xE0 La');
  build$add$default(stars, locTon + 8 | 0, 'Qu\u1ED1c \u1EA4n');
  build$add$default(stars, locTon - 7 | 0, '\u0110\u01B0\u1EDDng Ph\xF9');
  // Inline function 'kotlin.collections.forEachIndexed' call
  var index = 0;
  var tmp0_iterator = this.ae_1.g();
  while (tmp0_iterator.h()) {
    var item = tmp0_iterator.i();
    // Inline function 'com.tuvi.core.TuViCalculator.build.<anonymous>' call
    var tmp1 = index;
    index = tmp1 + 1 | 0;
    var i = checkIndexOverflow(tmp1);
    build$add$default(stars, locTon + imul_0(dir, i) | 0, item);
  }
  build$add$default(stars, this.de_1[yCan], 'Thi\xEAn Kh\xF4i');
  build$add$default(stars, this.ee_1[yCan], 'Thi\xEAn Vi\u1EC7t');
  build$add$default(stars, this.fe_1[yCan], 'Thi\xEAn Quan');
  build$add$default(stars, this.ge_1[yCan], 'Thi\xEAn Ph\xFAc');
  build$add$default(stars, this.he_1[yCan], 'L\u01B0u H\xE0');
  build$add$default(stars, this.ie_1[yCan], 'Thi\xEAn Tr\xF9');
  build$add$default(stars, locTon + 3 | 0, 'LN V\u0103n Tinh');
  // Inline function 'kotlin.collections.forEachIndexed' call
  var index_0 = 0;
  var tmp0_iterator_0 = this.be_1.g();
  while (tmp0_iterator_0.h()) {
    var item_0 = tmp0_iterator_0.i();
    // Inline function 'com.tuvi.core.TuViCalculator.build.<anonymous>' call
    var tmp1_0 = index_0;
    index_0 = tmp1_0 + 1 | 0;
    var i_0 = checkIndexOverflow(tmp1_0);
    build$add$default(stars, yChi + i_0 | 0, item_0);
  }
  build$add$default(stars, yChi + 1 | 0, 'Thi\xEAn Kh\xF4ng');
  build$add$default(stars, this.le_1[group], 'Thi\xEAn M\xE3');
  build$add$default(stars, this.me_1[group], '\u0110\xE0o Hoa');
  build$add$default(stars, this.ne_1[group], 'Hoa C\xE1i');
  build$add$default(stars, this.oe_1[group], 'Ki\u1EBFp S\xE1t');
  var hongLoan = CanChi_getInstance().mb(3 - yChi | 0);
  build$add$default(stars, hongLoan, 'H\u1ED3ng Loan');
  build$add$default(stars, hongLoan + 6 | 0, 'Thi\xEAn H\u1EF7');
  build$add$default(stars, 6 - yChi | 0, 'Thi\xEAn Kh\u1ED1c');
  build$add$default(stars, 6 + yChi | 0, 'Thi\xEAn H\u01B0');
  build$add$default(stars, 4 + yChi | 0, 'Long Tr\xEC');
  var phuongCac = CanChi_getInstance().mb(10 - yChi | 0);
  build$add$default(stars, phuongCac, 'Ph\u01B0\u1EE3ng C\xE1c');
  build$add$default(stars, phuongCac, 'Gi\u1EA3i Th\u1EA7n');
  build$add$default(stars, 9 + yChi | 0, 'Thi\xEAn \u0110\u1EE9c');
  build$add$default(stars, 5 + yChi | 0, 'Nguy\u1EC7t \u0110\u1EE9c');
  var season = ((yChi + 1 | 0) % 12 | 0) / 3 | 0;
  // Inline function 'kotlin.intArrayOf' call
  var tmp$ret$3 = new Int32Array([2, 5, 8, 11]);
  build$add$default(stars, tmp$ret$3[season], 'C\xF4 Th\u1EA7n');
  // Inline function 'kotlin.intArrayOf' call
  var tmp$ret$4 = new Int32Array([10, 1, 4, 7]);
  build$add$default(stars, tmp$ret$4[season], 'Qu\u1EA3 T\xFA');
  // Inline function 'kotlin.intArrayOf' call
  var tmp$ret$5 = new Int32Array([5, 1, 9]);
  build$add$default(stars, tmp$ret$5[yChi % 3 | 0], 'Ph\xE1 To\xE1i');
  build$add$default(stars, menh + yChi | 0, 'Thi\xEAn T\xE0i');
  build$add$default(stars, than + yChi | 0, 'Thi\xEAn Th\u1ECD');
  build$add$default(stars, (yChi - (month - 1 | 0) | 0) + h | 0, '\u0110\u1EA9u Qu\xE2n');
  build$add$default(stars, this.qe_1[group] + imul_0(dir, h) | 0, 'H\u1ECFa Tinh');
  build$add$default(stars, this.re_1[group] - imul_0(dir, h) | 0, 'Linh Tinh');
  build$add$default(stars, 4, 'Thi\xEAn La');
  build$add$default(stars, 10, '\u0110\u1ECBa V\xF5ng');
  build$add$default(stars, menh + 5 | 0, 'Thi\xEAn Th\u01B0\u01A1ng');
  build$add$default(stars, menh + 7 | 0, 'Thi\xEAn S\u1EE9');
  // Inline function 'kotlin.collections.forEachIndexed' call
  var index_1 = 0;
  var tmp0_iterator_1 = this.je_1.k(yCan).g();
  while (tmp0_iterator_1.h()) {
    var item_1 = tmp0_iterator_1.i();
    // Inline function 'com.tuvi.core.TuViCalculator.build.<anonymous>' call
    var tmp1_1 = index_1;
    index_1 = tmp1_1 + 1 | 0;
    var i_1 = checkIndexOverflow(tmp1_1);
    var p = build$posOf(stars, item_1);
    if (p >= 0) {
      build$add$default(stars, p, TuViCalculator_getInstance().ke_1.k(i_1));
    }
  }
  var vCan = CanChi_getInstance().yb(input.vg_1);
  var vChi = CanChi_getInstance().zb(input.vg_1);
  build$add(stars, vChi, 'Th\xE1i Tu\u1EBF', true);
  build$add(stars, vChi + 2 | 0, 'Tang M\xF4n', true);
  build$add(stars, vChi + 8 | 0, 'B\u1EA1ch H\u1ED5', true);
  build$add(stars, 6 - vChi | 0, 'Thi\xEAn Kh\u1ED1c', true);
  build$add(stars, 6 + vChi | 0, 'Thi\xEAn H\u01B0', true);
  build$add(stars, this.ce_1[vCan], 'L\u1ED9c T\u1ED3n', true);
  build$add(stars, this.ce_1[vCan] + 1 | 0, 'K\xECnh D\u01B0\u01A1ng', true);
  build$add(stars, this.ce_1[vCan] - 1 | 0, '\u0110\xE0 La', true);
  build$add(stars, this.le_1[vChi % 4 | 0], 'Thi\xEAn M\xE3', true);
  var trietStart = 8 - imul_0(2, yCan % 5 | 0) | 0;
  var triet = setOf_0([trietStart, trietStart + 1 | 0]);
  var tuanStart = CanChi_getInstance().mb((yChi - yCan | 0) + 10 | 0);
  var tuan = setOf_0([tuanStart, CanChi_getInstance().mb(tuanStart + 1 | 0)]);
  var tmp_1;
  switch (cuc.ef_1.p1_1) {
    case 1:
    case 4:
      tmp_1 = 8;
      break;
    case 2:
      tmp_1 = 11;
      break;
    case 0:
      tmp_1 = 5;
      break;
    case 3:
      tmp_1 = 2;
      break;
    default:
      noWhenBranchMatchedException();
      break;
  }
  var trangSinhStart = tmp_1;
  var tmp_2 = 0;
  // Inline function 'kotlin.arrayOfNulls' call
  var tmp_3 = fillArrayVal(Array(12), null);
  while (tmp_2 < 12) {
    tmp_3[tmp_2] = '';
    tmp_2 = tmp_2 + 1 | 0;
  }
  var trangSinh = tmp_3;
  // Inline function 'kotlin.collections.forEachIndexed' call
  var index_2 = 0;
  var tmp0_iterator_2 = this.zd_1.g();
  while (tmp0_iterator_2.h()) {
    var item_2 = tmp0_iterator_2.i();
    // Inline function 'com.tuvi.core.TuViCalculator.build.<anonymous>' call
    var tmp1_2 = index_2;
    index_2 = tmp1_2 + 1 | 0;
    var i_2 = checkIndexOverflow(tmp1_2);
    trangSinh[CanChi_getInstance().mb(trangSinhStart + imul_0(dir, i_2) | 0)] = item_2;
  }
  var daiHan = new Int32Array(12);
  var inductionVariable = 0;
  if (inductionVariable < 12)
    do {
      var i_3 = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      daiHan[CanChi_getInstance().mb(menh + imul_0(dir, i_3) | 0)] = cuc.cf_1 + imul_0(10, i_3) | 0;
    }
     while (inductionVariable < 12);
  var tieuStart = this.pe_1[group];
  var tieuDir = male ? 1 : -1;
  var viewAge = (input.vg_1 - lunar.kb_1 | 0) + 1 | 0;
  var tmp$ret$9;
  $l$block: {
    // Inline function 'kotlin.collections.firstOrNull' call
    var progression = until(0, 12);
    var inductionVariable_0 = progression.v7_1;
    var last = progression.w7_1;
    if (inductionVariable_0 <= last)
      do {
        var element = inductionVariable_0;
        inductionVariable_0 = inductionVariable_0 + 1 | 0;
        // Inline function 'com.tuvi.core.TuViCalculator.build.<anonymous>' call
        var it = element;
        if (viewAge >= daiHan[it] && viewAge < (daiHan[it] + 10 | 0)) {
          tmp$ret$9 = element;
          break $l$block;
        }
      }
       while (!(element === last));
    tmp$ret$9 = null;
  }
  var currentDaiHan = tmp$ret$9;
  // Inline function 'kotlin.collections.map' call
  var this_0 = until(0, 12);
  // Inline function 'kotlin.collections.mapTo' call
  var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
  var inductionVariable_1 = this_0.v7_1;
  var last_0 = this_0.w7_1;
  if (inductionVariable_1 <= last_0)
    do {
      var item_3 = inductionVariable_1;
      inductionVariable_1 = inductionVariable_1 + 1 | 0;
      // Inline function 'com.tuvi.core.TuViCalculator.build.<anonymous>' call
      var chi = item_3;
      var tmp_4 = build$palaceCan(canDan, chi);
      var tmp_5 = TuViCalculator_getInstance().yd_1.k(CanChi_getInstance().mb(chi - menh | 0));
      var tmp_6 = chi === than;
      var tmp_7 = daiHan[chi];
      var tmp_8 = CanChi_getInstance().mb(yChi + imul_0(tieuDir, chi - tieuStart | 0) | 0);
      var tmp_9 = trangSinh[chi];
      // Inline function 'kotlin.collections.sortedBy' call
      var this_1 = stars[chi];
      // Inline function 'kotlin.comparisons.compareBy' call
      var tmp_10 = TuViCalculator$build$lambda;
      var tmp$ret$10 = new sam$kotlin_Comparator$0_0(tmp_10);
      var tmp$ret$11 = sortedWith(this_1, tmp$ret$10);
      var tmp$ret$12 = new Palace(chi, tmp_4, tmp_5, tmp_6, tmp_7, tmp_8, tmp_9, tmp$ret$11, tuan.f1(chi), triet.f1(chi));
      destination.e(tmp$ret$12);
    }
     while (!(item_3 === last_0));
  var palaces = destination;
  var tmp$ret$16;
  $l$block_0: {
    // Inline function 'kotlin.collections.first' call
    var tmp0_iterator_3 = palaces.g();
    while (tmp0_iterator_3.h()) {
      var element_0 = tmp0_iterator_3.i();
      // Inline function 'com.tuvi.core.TuViCalculator.build.<anonymous>' call
      if (element_0.tc_1 === vChi) {
        tmp$ret$16 = element_0;
        break $l$block_0;
      }
    }
    throw NoSuchElementException_init_$Create$_0('Collection contains no element matching the predicate.');
  }
  var tieuHanPalace = tmp$ret$16.oc_1;
  return new TuViChart(input, lunar, yCan, yChi, CanChi_getInstance().ob(lunar.kb_1, month), CanChi_getInstance().pb(month), CanChi_getInstance().gb(jd), CanChi_getInstance().hb(jd), CanChi_getInstance().ac(CanChi_getInstance().gb(jd), h), (yang ? 'D\u01B0\u01A1ng ' : '\xC2m ') + input.sg_1.yg_1, thuan, CanChi_getInstance().cc(yCan, yChi), cuc, menh, than, this.se_1.k(menh), this.te_1.k(yChi), this.yd_1.k(CanChi_getInstance().mb(than - menh | 0)), yang === ((menh % 2 | 0) === 0), palaces, CanChi_getInstance().v9(input.vg_1), viewAge, currentDaiHan, tieuHanPalace);
};
var TuViCalculator_instance;
function TuViCalculator_getInstance() {
  if (TuViCalculator_instance == null)
    new TuViCalculator();
  return TuViCalculator_instance;
}
var Gender_NAM_instance;
var Gender_NU_instance;
var Gender_entriesInitialized;
function Gender_initEntries() {
  if (Gender_entriesInitialized)
    return Unit_instance;
  Gender_entriesInitialized = true;
  Gender_NAM_instance = new Gender('NAM', 0, 'Nam');
  Gender_NU_instance = new Gender('NU', 1, 'N\u1EEF');
}
function Gender(name, ordinal, label) {
  Enum.call(this, name, ordinal);
  this.yg_1 = label;
}
var Cuc_THUY_NHI_instance;
var Cuc_MOC_TAM_instance;
var Cuc_KIM_TU_instance;
var Cuc_THO_NGU_instance;
var Cuc_HOA_LUC_instance;
function Companion_11() {
}
protoOf(Companion_11).hp = function (element) {
  var tmp$ret$1;
  $l$block: {
    // Inline function 'kotlin.collections.first' call
    var tmp0_iterator = get_entries_1().g();
    while (tmp0_iterator.h()) {
      var element_0 = tmp0_iterator.i();
      // Inline function 'com.tuvi.core.Companion.of.<anonymous>' call
      if (element_0.ef_1.equals(element)) {
        tmp$ret$1 = element_0;
        break $l$block;
      }
    }
    throw NoSuchElementException_init_$Create$_0('Collection contains no element matching the predicate.');
  }
  return tmp$ret$1;
};
var Companion_instance_11;
function Companion_getInstance_11() {
  return Companion_instance_11;
}
function values_1() {
  return [Cuc_THUY_NHI_getInstance(), Cuc_MOC_TAM_getInstance(), Cuc_KIM_TU_getInstance(), Cuc_THO_NGU_getInstance(), Cuc_HOA_LUC_getInstance()];
}
function get_entries_1() {
  if ($ENTRIES_1 == null)
    $ENTRIES_1 = enumEntries(values_1());
  return $ENTRIES_1;
}
var Cuc_entriesInitialized;
function Cuc_initEntries() {
  if (Cuc_entriesInitialized)
    return Unit_instance;
  Cuc_entriesInitialized = true;
  Cuc_THUY_NHI_instance = new Cuc('THUY_NHI', 0, 2, 'Th\u1EE7y nh\u1ECB c\u1EE5c', Element_THUY_getInstance());
  Cuc_MOC_TAM_instance = new Cuc('MOC_TAM', 1, 3, 'M\u1ED9c tam c\u1EE5c', Element_MOC_getInstance());
  Cuc_KIM_TU_instance = new Cuc('KIM_TU', 2, 4, 'Kim t\u1EE9 c\u1EE5c', Element_KIM_getInstance());
  Cuc_THO_NGU_instance = new Cuc('THO_NGU', 3, 5, 'Th\u1ED5 ng\u0169 c\u1EE5c', Element_THO_getInstance());
  Cuc_HOA_LUC_instance = new Cuc('HOA_LUC', 4, 6, 'H\u1ECFa l\u1EE5c c\u1EE5c', Element_HOA_getInstance());
}
var $ENTRIES_1;
function Cuc(name, ordinal, number, label, element) {
  Enum.call(this, name, ordinal);
  this.cf_1 = number;
  this.df_1 = label;
  this.ef_1 = element;
}
function BirthInput(name, gender, solar, hourChi, viewYear) {
  this.rg_1 = name;
  this.sg_1 = gender;
  this.tg_1 = solar;
  this.ug_1 = hourChi;
  this.vg_1 = viewYear;
}
protoOf(BirthInput).toString = function () {
  return 'BirthInput(name=' + this.rg_1 + ', gender=' + this.sg_1.toString() + ', solar=' + this.tg_1.toString() + ', hourChi=' + this.ug_1 + ', viewYear=' + this.vg_1 + ')';
};
protoOf(BirthInput).hashCode = function () {
  var result = getStringHashCode(this.rg_1);
  result = imul_0(result, 31) + this.sg_1.hashCode() | 0;
  result = imul_0(result, 31) + this.tg_1.hashCode() | 0;
  result = imul_0(result, 31) + this.ug_1 | 0;
  result = imul_0(result, 31) + this.vg_1 | 0;
  return result;
};
protoOf(BirthInput).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof BirthInput))
    return false;
  var tmp0_other_with_cast = other instanceof BirthInput ? other : THROW_CCE();
  if (!(this.rg_1 === tmp0_other_with_cast.rg_1))
    return false;
  if (!this.sg_1.equals(tmp0_other_with_cast.sg_1))
    return false;
  if (!this.tg_1.equals(tmp0_other_with_cast.tg_1))
    return false;
  if (!(this.ug_1 === tmp0_other_with_cast.ug_1))
    return false;
  if (!(this.vg_1 === tmp0_other_with_cast.vg_1))
    return false;
  return true;
};
function PlacedStar(name, brightness, luu) {
  brightness = brightness === VOID ? null : brightness;
  luu = luu === VOID ? false : luu;
  this.ve_1 = name;
  this.we_1 = brightness;
  this.xe_1 = luu;
}
protoOf(PlacedStar).rj = function () {
  return Stars_getInstance().ki(this.ve_1);
};
protoOf(PlacedStar).ag = function () {
  return this.rj().mi_1;
};
protoOf(PlacedStar).zf = function () {
  return !(this.we_1 == null) ? this.ve_1 + ' (' + this.we_1.dg_1 + ')' : this.ve_1;
};
protoOf(PlacedStar).toString = function () {
  return 'PlacedStar(name=' + this.ve_1 + ', brightness=' + toString_0(this.we_1) + ', luu=' + this.xe_1 + ')';
};
protoOf(PlacedStar).hashCode = function () {
  var result = getStringHashCode(this.ve_1);
  result = imul_0(result, 31) + (this.we_1 == null ? 0 : this.we_1.hashCode()) | 0;
  result = imul_0(result, 31) + getBooleanHashCode(this.xe_1) | 0;
  return result;
};
protoOf(PlacedStar).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof PlacedStar))
    return false;
  var tmp0_other_with_cast = other instanceof PlacedStar ? other : THROW_CCE();
  if (!(this.ve_1 === tmp0_other_with_cast.ve_1))
    return false;
  if (!equals(this.we_1, tmp0_other_with_cast.we_1))
    return false;
  if (!(this.xe_1 === tmp0_other_with_cast.xe_1))
    return false;
  return true;
};
function Palace(chi, can, name, isThan, daiHan, tieuHanChi, trangSinh, stars, tuan, triet) {
  this.oc_1 = chi;
  this.pc_1 = can;
  this.qc_1 = name;
  this.rc_1 = isThan;
  this.sc_1 = daiHan;
  this.tc_1 = tieuHanChi;
  this.uc_1 = trangSinh;
  this.vc_1 = stars;
  this.wc_1 = tuan;
  this.xc_1 = triet;
}
protoOf(Palace).yc = function () {
  return CanChi_getInstance().s9_1.k(this.oc_1);
};
protoOf(Palace).gg = function () {
  return CanChi_getInstance().nb(this.pc_1, this.oc_1);
};
protoOf(Palace).pj = function () {
  // Inline function 'kotlin.collections.filter' call
  // Inline function 'kotlin.collections.filterTo' call
  var this_0 = this.vc_1;
  var destination = ArrayList_init_$Create$();
  var tmp0_iterator = this_0.g();
  while (tmp0_iterator.h()) {
    var element = tmp0_iterator.i();
    // Inline function 'com.tuvi.core.Palace.<get-majorStars>.<anonymous>' call
    if (element.ag().equals(StarKind_CHINH_getInstance()) && !element.xe_1) {
      destination.e(element);
    }
  }
  return destination;
};
protoOf(Palace).gl = function () {
  // Inline function 'kotlin.collections.filter' call
  // Inline function 'kotlin.collections.filterTo' call
  var this_0 = this.vc_1;
  var destination = ArrayList_init_$Create$();
  var tmp0_iterator = this_0.g();
  while (tmp0_iterator.h()) {
    var element = tmp0_iterator.i();
    // Inline function 'com.tuvi.core.Palace.<get-minorStars>.<anonymous>' call
    if (!element.ag().equals(StarKind_CHINH_getInstance()) && !element.xe_1) {
      destination.e(element);
    }
  }
  return destination;
};
protoOf(Palace).pf = function () {
  // Inline function 'kotlin.collections.filter' call
  // Inline function 'kotlin.collections.filterTo' call
  var this_0 = this.vc_1;
  var destination = ArrayList_init_$Create$();
  var tmp0_iterator = this_0.g();
  while (tmp0_iterator.h()) {
    var element = tmp0_iterator.i();
    // Inline function 'com.tuvi.core.Palace.<get-luuStars>.<anonymous>' call
    if (element.xe_1) {
      destination.e(element);
    }
  }
  return destination;
};
protoOf(Palace).toString = function () {
  return 'Palace(chi=' + this.oc_1 + ', can=' + this.pc_1 + ', name=' + this.qc_1 + ', isThan=' + this.rc_1 + ', daiHan=' + this.sc_1 + ', tieuHanChi=' + this.tc_1 + ', trangSinh=' + this.uc_1 + ', stars=' + toString_1(this.vc_1) + ', tuan=' + this.wc_1 + ', triet=' + this.xc_1 + ')';
};
protoOf(Palace).hashCode = function () {
  var result = this.oc_1;
  result = imul_0(result, 31) + this.pc_1 | 0;
  result = imul_0(result, 31) + getStringHashCode(this.qc_1) | 0;
  result = imul_0(result, 31) + getBooleanHashCode(this.rc_1) | 0;
  result = imul_0(result, 31) + this.sc_1 | 0;
  result = imul_0(result, 31) + this.tc_1 | 0;
  result = imul_0(result, 31) + getStringHashCode(this.uc_1) | 0;
  result = imul_0(result, 31) + hashCode(this.vc_1) | 0;
  result = imul_0(result, 31) + getBooleanHashCode(this.wc_1) | 0;
  result = imul_0(result, 31) + getBooleanHashCode(this.xc_1) | 0;
  return result;
};
protoOf(Palace).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof Palace))
    return false;
  var tmp0_other_with_cast = other instanceof Palace ? other : THROW_CCE();
  if (!(this.oc_1 === tmp0_other_with_cast.oc_1))
    return false;
  if (!(this.pc_1 === tmp0_other_with_cast.pc_1))
    return false;
  if (!(this.qc_1 === tmp0_other_with_cast.qc_1))
    return false;
  if (!(this.rc_1 === tmp0_other_with_cast.rc_1))
    return false;
  if (!(this.sc_1 === tmp0_other_with_cast.sc_1))
    return false;
  if (!(this.tc_1 === tmp0_other_with_cast.tc_1))
    return false;
  if (!(this.uc_1 === tmp0_other_with_cast.uc_1))
    return false;
  if (!equals(this.vc_1, tmp0_other_with_cast.vc_1))
    return false;
  if (!(this.wc_1 === tmp0_other_with_cast.wc_1))
    return false;
  if (!(this.xc_1 === tmp0_other_with_cast.xc_1))
    return false;
  return true;
};
function TuViChart(input, lunar, yearCan, yearChi, monthCan, monthChi, dayCan, dayChi, hourCan, amDuong, thuan, banMenh, cuc, menhChi, thanChi, chuMenh, chuThan, thanCu, amDuongThuanLy, palaces, viewYearCanChi, viewAge, currentDaiHanChi, tieuHanPalaceChi) {
  this.ad_1 = input;
  this.bd_1 = lunar;
  this.cd_1 = yearCan;
  this.dd_1 = yearChi;
  this.ed_1 = monthCan;
  this.fd_1 = monthChi;
  this.gd_1 = dayCan;
  this.hd_1 = dayChi;
  this.id_1 = hourCan;
  this.jd_1 = amDuong;
  this.kd_1 = thuan;
  this.ld_1 = banMenh;
  this.md_1 = cuc;
  this.nd_1 = menhChi;
  this.od_1 = thanChi;
  this.pd_1 = chuMenh;
  this.qd_1 = chuThan;
  this.rd_1 = thanCu;
  this.sd_1 = amDuongThuanLy;
  this.td_1 = palaces;
  this.ud_1 = viewYearCanChi;
  this.vd_1 = viewAge;
  this.wd_1 = currentDaiHanChi;
  this.xd_1 = tieuHanPalaceChi;
}
protoOf(TuViChart).qj = function () {
  return this.td_1.k(this.nd_1);
};
protoOf(TuViChart).xo = function () {
  return this.td_1.k(this.od_1);
};
protoOf(TuViChart).gf = function (name) {
  var tmp$ret$1;
  $l$block: {
    // Inline function 'kotlin.collections.first' call
    var tmp0_iterator = this.td_1.g();
    while (tmp0_iterator.h()) {
      var element = tmp0_iterator.i();
      // Inline function 'com.tuvi.core.TuViChart.palaceNamed.<anonymous>' call
      if (element.qc_1 === name) {
        tmp$ret$1 = element;
        break $l$block;
      }
    }
    throw NoSuchElementException_init_$Create$_0('Collection contains no element matching the predicate.');
  }
  return tmp$ret$1;
};
protoOf(TuViChart).fl = function (palace) {
  return this.td_1.k(CanChi_getInstance().mb(palace.oc_1 + 6 | 0));
};
protoOf(TuViChart).toString = function () {
  return 'TuViChart(input=' + this.ad_1.toString() + ', lunar=' + this.bd_1.toString() + ', yearCan=' + this.cd_1 + ', yearChi=' + this.dd_1 + ', monthCan=' + this.ed_1 + ', monthChi=' + this.fd_1 + ', dayCan=' + this.gd_1 + ', dayChi=' + this.hd_1 + ', hourCan=' + this.id_1 + ', amDuong=' + this.jd_1 + ', thuan=' + this.kd_1 + ', banMenh=' + this.ld_1.toString() + ', cuc=' + this.md_1.toString() + ', menhChi=' + this.nd_1 + ', thanChi=' + this.od_1 + ', chuMenh=' + this.pd_1 + ', chuThan=' + this.qd_1 + ', thanCu=' + this.rd_1 + ', amDuongThuanLy=' + this.sd_1 + ', palaces=' + toString_1(this.td_1) + ', viewYearCanChi=' + this.ud_1 + ', viewAge=' + this.vd_1 + ', currentDaiHanChi=' + this.wd_1 + ', tieuHanPalaceChi=' + this.xd_1 + ')';
};
protoOf(TuViChart).hashCode = function () {
  var result = this.ad_1.hashCode();
  result = imul_0(result, 31) + this.bd_1.hashCode() | 0;
  result = imul_0(result, 31) + this.cd_1 | 0;
  result = imul_0(result, 31) + this.dd_1 | 0;
  result = imul_0(result, 31) + this.ed_1 | 0;
  result = imul_0(result, 31) + this.fd_1 | 0;
  result = imul_0(result, 31) + this.gd_1 | 0;
  result = imul_0(result, 31) + this.hd_1 | 0;
  result = imul_0(result, 31) + this.id_1 | 0;
  result = imul_0(result, 31) + getStringHashCode(this.jd_1) | 0;
  result = imul_0(result, 31) + getBooleanHashCode(this.kd_1) | 0;
  result = imul_0(result, 31) + this.ld_1.hashCode() | 0;
  result = imul_0(result, 31) + this.md_1.hashCode() | 0;
  result = imul_0(result, 31) + this.nd_1 | 0;
  result = imul_0(result, 31) + this.od_1 | 0;
  result = imul_0(result, 31) + getStringHashCode(this.pd_1) | 0;
  result = imul_0(result, 31) + getStringHashCode(this.qd_1) | 0;
  result = imul_0(result, 31) + getStringHashCode(this.rd_1) | 0;
  result = imul_0(result, 31) + getBooleanHashCode(this.sd_1) | 0;
  result = imul_0(result, 31) + hashCode(this.td_1) | 0;
  result = imul_0(result, 31) + getStringHashCode(this.ud_1) | 0;
  result = imul_0(result, 31) + this.vd_1 | 0;
  result = imul_0(result, 31) + (this.wd_1 == null ? 0 : this.wd_1) | 0;
  result = imul_0(result, 31) + this.xd_1 | 0;
  return result;
};
protoOf(TuViChart).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof TuViChart))
    return false;
  var tmp0_other_with_cast = other instanceof TuViChart ? other : THROW_CCE();
  if (!this.ad_1.equals(tmp0_other_with_cast.ad_1))
    return false;
  if (!this.bd_1.equals(tmp0_other_with_cast.bd_1))
    return false;
  if (!(this.cd_1 === tmp0_other_with_cast.cd_1))
    return false;
  if (!(this.dd_1 === tmp0_other_with_cast.dd_1))
    return false;
  if (!(this.ed_1 === tmp0_other_with_cast.ed_1))
    return false;
  if (!(this.fd_1 === tmp0_other_with_cast.fd_1))
    return false;
  if (!(this.gd_1 === tmp0_other_with_cast.gd_1))
    return false;
  if (!(this.hd_1 === tmp0_other_with_cast.hd_1))
    return false;
  if (!(this.id_1 === tmp0_other_with_cast.id_1))
    return false;
  if (!(this.jd_1 === tmp0_other_with_cast.jd_1))
    return false;
  if (!(this.kd_1 === tmp0_other_with_cast.kd_1))
    return false;
  if (!this.ld_1.equals(tmp0_other_with_cast.ld_1))
    return false;
  if (!this.md_1.equals(tmp0_other_with_cast.md_1))
    return false;
  if (!(this.nd_1 === tmp0_other_with_cast.nd_1))
    return false;
  if (!(this.od_1 === tmp0_other_with_cast.od_1))
    return false;
  if (!(this.pd_1 === tmp0_other_with_cast.pd_1))
    return false;
  if (!(this.qd_1 === tmp0_other_with_cast.qd_1))
    return false;
  if (!(this.rd_1 === tmp0_other_with_cast.rd_1))
    return false;
  if (!(this.sd_1 === tmp0_other_with_cast.sd_1))
    return false;
  if (!equals(this.td_1, tmp0_other_with_cast.td_1))
    return false;
  if (!(this.ud_1 === tmp0_other_with_cast.ud_1))
    return false;
  if (!(this.vd_1 === tmp0_other_with_cast.vd_1))
    return false;
  if (!(this.wd_1 == tmp0_other_with_cast.wd_1))
    return false;
  if (!(this.xd_1 === tmp0_other_with_cast.xd_1))
    return false;
  return true;
};
function Gender_NAM_getInstance() {
  Gender_initEntries();
  return Gender_NAM_instance;
}
function Gender_NU_getInstance() {
  Gender_initEntries();
  return Gender_NU_instance;
}
function Cuc_THUY_NHI_getInstance() {
  Cuc_initEntries();
  return Cuc_THUY_NHI_instance;
}
function Cuc_MOC_TAM_getInstance() {
  Cuc_initEntries();
  return Cuc_MOC_TAM_instance;
}
function Cuc_KIM_TU_getInstance() {
  Cuc_initEntries();
  return Cuc_KIM_TU_instance;
}
function Cuc_THO_NGU_getInstance() {
  Cuc_initEntries();
  return Cuc_THO_NGU_instance;
}
function Cuc_HOA_LUC_getInstance() {
  Cuc_initEntries();
  return Cuc_HOA_LUC_instance;
}
function Reason(text, points) {
  this.ip_1 = text;
  this.jp_1 = points;
}
protoOf(Reason).toString = function () {
  return 'Reason(text=' + this.ip_1 + ', points=' + this.jp_1 + ')';
};
protoOf(Reason).hashCode = function () {
  var result = getStringHashCode(this.ip_1);
  result = imul_0(result, 31) + this.jp_1 | 0;
  return result;
};
protoOf(Reason).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof Reason))
    return false;
  var tmp0_other_with_cast = other instanceof Reason ? other : THROW_CCE();
  if (!(this.ip_1 === tmp0_other_with_cast.ip_1))
    return false;
  if (!(this.jp_1 === tmp0_other_with_cast.jp_1))
    return false;
  return true;
};
function Candidate(year, canChi, menh, score, good, reasons) {
  this.kp_1 = year;
  this.lp_1 = canChi;
  this.mp_1 = menh;
  this.np_1 = score;
  this.op_1 = good;
  this.pp_1 = reasons;
}
protoOf(Candidate).toString = function () {
  return 'Candidate(year=' + this.kp_1 + ', canChi=' + this.lp_1 + ', menh=' + this.mp_1 + ', score=' + this.np_1 + ', good=' + this.op_1 + ', reasons=' + toString_1(this.pp_1) + ')';
};
protoOf(Candidate).hashCode = function () {
  var result = this.kp_1;
  result = imul_0(result, 31) + getStringHashCode(this.lp_1) | 0;
  result = imul_0(result, 31) + getStringHashCode(this.mp_1) | 0;
  result = imul_0(result, 31) + this.np_1 | 0;
  result = imul_0(result, 31) + this.op_1 | 0;
  result = imul_0(result, 31) + hashCode(this.pp_1) | 0;
  return result;
};
protoOf(Candidate).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof Candidate))
    return false;
  var tmp0_other_with_cast = other instanceof Candidate ? other : THROW_CCE();
  if (!(this.kp_1 === tmp0_other_with_cast.kp_1))
    return false;
  if (!(this.lp_1 === tmp0_other_with_cast.lp_1))
    return false;
  if (!(this.mp_1 === tmp0_other_with_cast.mp_1))
    return false;
  if (!(this.np_1 === tmp0_other_with_cast.np_1))
    return false;
  if (!(this.op_1 === tmp0_other_with_cast.op_1))
    return false;
  if (!equals(this.pp_1, tmp0_other_with_cast.pp_1))
    return false;
  return true;
};
function sam$kotlin_Comparator$0_1(function_0) {
  this.qp_1 = function_0;
}
protoOf(sam$kotlin_Comparator$0_1).tn = function (a, b) {
  return this.qp_1(a, b);
};
protoOf(sam$kotlin_Comparator$0_1).compare = function (a, b) {
  return this.tn(a, b);
};
protoOf(sam$kotlin_Comparator$0_1).e2 = function () {
  return this.qp_1;
};
protoOf(sam$kotlin_Comparator$0_1).equals = function (other) {
  var tmp;
  if (!(other == null) ? isInterface(other, Comparator) : false) {
    var tmp_0;
    if (!(other == null) ? isInterface(other, FunctionAdapter) : false) {
      tmp_0 = equals(this.e2(), other.e2());
    } else {
      tmp_0 = false;
    }
    tmp = tmp_0;
  } else {
    tmp = false;
  }
  return tmp;
};
protoOf(sam$kotlin_Comparator$0_1).hashCode = function () {
  return hashCode(this.e2());
};
function XongDat$rank$lambda(a, b) {
  // Inline function 'kotlin.comparisons.compareValuesBy' call
  // Inline function 'com.tuvi.core.XongDat.rank.<anonymous>' call
  var tmp = b.np_1;
  // Inline function 'com.tuvi.core.XongDat.rank.<anonymous>' call
  var tmp$ret$1 = a.np_1;
  return compareValues(tmp, tmp$ret$1);
}
function XongDat$rank$lambda_0($this) {
  return function (a, b) {
    var previousCompare = $this.compare(a, b);
    var tmp;
    if (!(previousCompare === 0)) {
      tmp = previousCompare;
    } else {
      // Inline function 'kotlin.comparisons.compareValuesBy' call
      // Inline function 'com.tuvi.core.XongDat.rank.<anonymous>' call
      var tmp_0 = b.op_1;
      // Inline function 'com.tuvi.core.XongDat.rank.<anonymous>' call
      var tmp$ret$1 = a.op_1;
      tmp = compareValues(tmp_0, tmp$ret$1);
    }
    return tmp;
  };
}
function XongDat$rank$lambda_1($this) {
  return function (a, b) {
    var previousCompare = $this.compare(a, b);
    var tmp;
    if (!(previousCompare === 0)) {
      tmp = previousCompare;
    } else {
      // Inline function 'kotlin.comparisons.compareValuesBy' call
      // Inline function 'com.tuvi.core.XongDat.rank.<anonymous>' call
      var tmp_0 = a.kp_1;
      // Inline function 'com.tuvi.core.XongDat.rank.<anonymous>' call
      var tmp$ret$1 = b.kp_1;
      tmp = compareValues(tmp_0, tmp$ret$1);
    }
    return tmp;
  };
}
function XongDat() {
  XongDat_instance = this;
  this.rp_1 = setOf_0([setOf_0([0, 1]), setOf_0([2, 11]), setOf_0([3, 10]), setOf_0([4, 9]), setOf_0([5, 8]), setOf_0([6, 7])]);
  this.sp_1 = setOf_0([setOf_0([0, 7]), setOf_0([1, 6]), setOf_0([2, 5]), setOf_0([3, 4]), setOf_0([8, 11]), setOf_0([9, 10])]);
}
protoOf(XongDat).tp = function (x, y, who) {
  var xs = CanChi_getInstance().s9_1.k(x);
  var ys = CanChi_getInstance().s9_1.k(y);
  return !(x === y) && (x % 4 | 0) === (y % 4 | 0) ? new Reason(xs + ' \u2013 ' + ys + ' tam h\u1EE3p v\u1EDBi ' + who, 2) : this.rp_1.f1(setOf_0([x, y])) ? new Reason(xs + ' \u2013 ' + ys + ' l\u1EE5c h\u1EE3p v\u1EDBi ' + who, 2) : CanChi_getInstance().mb(x - y | 0) === 6 ? new Reason(xs + ' \u2013 ' + ys + ' l\u1EE5c xung v\u1EDBi ' + who + ', c\u1EA7n c\xE2n nh\u1EAFc', -2) : this.sp_1.f1(setOf_0([x, y])) ? new Reason(xs + ' \u2013 ' + ys + ' l\u1EE5c h\u1EA1i v\u1EDBi ' + who + ', c\u1EA7n c\xE2n nh\u1EAFc', -2) : null;
};
protoOf(XongDat).up = function (x, y, who) {
  return CanChi_getInstance().va(x - y | 0, 10) === 5 ? new Reason('can ' + CanChi_getInstance().r9_1.k(x) + ' \u2013 ' + CanChi_getInstance().r9_1.k(y) + ' ng\u0169 h\u1EE3p v\u1EDBi ' + who, 1) : null;
};
protoOf(XongDat).vp = function (x, y, who) {
  return x.xb_1.ub(y.xb_1) ? new Reason('m\u1EC7nh ' + x.xb_1.tb_1 + ' sinh ' + y.xb_1.tb_1 + ' c\u1EE7a ' + who, 2) : y.xb_1.ub(x.xb_1) ? new Reason('m\u1EC7nh ' + x.xb_1.tb_1 + ' \u0111\u01B0\u1EE3c ' + y.xb_1.tb_1 + ' c\u1EE7a ' + who + ' sinh', 2) : x.xb_1.equals(y.xb_1) ? new Reason('m\u1EC7nh ' + x.xb_1.tb_1 + ' c\xF9ng h\xE0nh v\u1EDBi ' + who + ' (t\u01B0\u01A1ng h\xF2a)', 1) : new Reason('m\u1EC7nh ' + x.xb_1.tb_1 + ' v\xE0 ' + y.xb_1.tb_1 + ' c\u1EE7a ' + who + ' t\u01B0\u01A1ng kh\u1EAFc, c\u1EA7n c\xE2n nh\u1EAFc', -1);
};
protoOf(XongDat).wp = function (candidate, host, viewYear) {
  var c = new Person(candidate, Gender_NAM_getInstance());
  var h = new Person(host, Gender_NAM_getInstance());
  var y = new Person(viewYear, Gender_NAM_getInstance());
  var r = listOfNotNull([this.tp(c.tm(), h.tm(), 'gia ch\u1EE7'), this.tp(c.tm(), y.tm(), 'n\u0103m ' + y.xl()), this.up(c.sm(), h.sm(), 'gia ch\u1EE7'), this.up(c.sm(), y.sm(), 'n\u0103m ' + y.xl()), this.vp(c.qj(), h.qj(), 'gia ch\u1EE7'), this.vp(c.qj(), y.qj(), 'n\u0103m ' + y.xl())]);
  var tmp = c.xl();
  var tmp_0 = c.qj().wb_1;
  // Inline function 'kotlin.collections.sumOf' call
  var sum = 0;
  var tmp0_iterator = r.g();
  while (tmp0_iterator.h()) {
    var element = tmp0_iterator.i();
    var tmp_1 = sum;
    // Inline function 'com.tuvi.core.XongDat.score.<anonymous>' call
    sum = tmp_1 + element.jp_1 | 0;
  }
  var tmp_2 = sum;
  var tmp$ret$2;
  $l$block: {
    // Inline function 'kotlin.collections.count' call
    var tmp_3;
    if (isInterface(r, Collection)) {
      tmp_3 = r.l();
    } else {
      tmp_3 = false;
    }
    if (tmp_3) {
      tmp$ret$2 = 0;
      break $l$block;
    }
    var count = 0;
    var tmp0_iterator_0 = r.g();
    while (tmp0_iterator_0.h()) {
      var element_0 = tmp0_iterator_0.i();
      // Inline function 'com.tuvi.core.XongDat.score.<anonymous>' call
      if (element_0.jp_1 > 0) {
        count = count + 1 | 0;
        checkCountOverflow(count);
      }
    }
    tmp$ret$2 = count;
  }
  return new Candidate(candidate, tmp, tmp_0, tmp_2, tmp$ret$2, r);
};
protoOf(XongDat).xp = function (host, viewYear, from, to) {
  // Inline function 'kotlin.collections.map' call
  var this_0 = numberRangeToNumber(from, to);
  // Inline function 'kotlin.collections.mapTo' call
  var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
  var inductionVariable = this_0.v7_1;
  var last = this_0.w7_1;
  if (inductionVariable <= last)
    do {
      var item = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      // Inline function 'com.tuvi.core.XongDat.rank.<anonymous>' call
      var it = item;
      var tmp$ret$0 = XongDat_getInstance().wp(it, host, viewYear);
      destination.e(tmp$ret$0);
    }
     while (!(item === last));
  var tmp = destination;
  // Inline function 'kotlin.comparisons.thenBy' call
  // Inline function 'kotlin.comparisons.thenByDescending' call
  // Inline function 'kotlin.comparisons.compareByDescending' call
  var tmp_0 = XongDat$rank$lambda;
  var this_1 = new sam$kotlin_Comparator$0_1(tmp_0);
  var tmp_1 = XongDat$rank$lambda_0(this_1);
  var this_2 = new sam$kotlin_Comparator$0_1(tmp_1);
  var tmp_2 = XongDat$rank$lambda_1(this_2);
  var tmp$ret$5 = new sam$kotlin_Comparator$0_1(tmp_2);
  return sortedWith(tmp, tmp$ret$5);
};
protoOf(XongDat).yp = function (score) {
  return score >= 7 ? 'R\u1EA5t h\u1EE3p' : score >= 4 ? 'H\u1EE3p' : score >= 1 ? 'T\u1EA1m h\u1EE3p' : 'C\u1EA7n c\xE2n nh\u1EAFc';
};
protoOf(XongDat).zp = function (day, month, year, viewYear, from, to, limit) {
  if (!(1901 <= year ? year <= 2099 : false) || !(1 <= month ? month <= 12 : false) || !(1 <= day ? day <= Almanac_getInstance().qb(month, year) : false))
    return '{"error":"Ng\xE0y sinh gia ch\u1EE7 kh\xF4ng h\u1EE3p l\u1EC7"}';
  if (!(1901 <= viewYear ? viewYear <= 2099 : false) || from > to || (to - from | 0) > 100)
    return '{"error":"Kho\u1EA3ng n\u0103m kh\xF4ng h\u1EE3p l\u1EC7"}';
  var host = LunarCalendar_instance.fb(new SolarDate(day, month, year)).kb_1;
  var hp = new Person(host, Gender_NAM_getInstance());
  var vp = new Person(viewYear, Gender_NAM_getInstance());
  var list = this.xp(host, viewYear, from, to);
  // Inline function 'kotlin.text.buildString' call
  // Inline function 'kotlin.contracts.contract' call
  // Inline function 'kotlin.apply' call
  var this_0 = StringBuilder_init_$Create$_0();
  // Inline function 'kotlin.contracts.contract' call
  // Inline function 'com.tuvi.core.XongDat.json.<anonymous>' call
  this_0.m5('{"host":{"year":').e6(host).m5(',"canChi":').m5(ChartJson_instance.y8(hp.xl()));
  this_0.m5(',"menh":').m5(ChartJson_instance.y8(hp.qj().wb_1)).m5('},"view":{"year":').e6(viewYear);
  this_0.m5(',"canChi":').m5(ChartJson_instance.y8(vp.xl())).m5(',"menh":').m5(ChartJson_instance.y8(vp.qj().wb_1)).m5('},"list":[');
  // Inline function 'kotlin.collections.forEachIndexed' call
  var index = 0;
  var tmp0_iterator = take(list, limit).g();
  while (tmp0_iterator.h()) {
    var item = tmp0_iterator.i();
    // Inline function 'com.tuvi.core.XongDat.json.<anonymous>.<anonymous>' call
    var tmp1 = index;
    index = tmp1 + 1 | 0;
    if (checkIndexOverflow(tmp1) > 0) {
      this_0.n5(_Char___init__impl__6a9atx(44));
    }
    this_0.m5('{"year":').e6(item.kp_1).m5(',"canChi":').m5(ChartJson_instance.y8(item.lp_1));
    this_0.m5(',"menh":').m5(ChartJson_instance.y8(item.mp_1)).m5(',"score":').e6(item.np_1);
    this_0.m5(',"label":').m5(ChartJson_instance.y8(XongDat_getInstance().yp(item.np_1))).m5(',"reasons":[');
    // Inline function 'kotlin.collections.forEachIndexed' call
    var index_0 = 0;
    var tmp0_iterator_0 = item.pp_1.g();
    while (tmp0_iterator_0.h()) {
      var item_0 = tmp0_iterator_0.i();
      // Inline function 'com.tuvi.core.XongDat.json.<anonymous>.<anonymous>.<anonymous>' call
      var tmp1_0 = index_0;
      index_0 = tmp1_0 + 1 | 0;
      if (checkIndexOverflow(tmp1_0) > 0) {
        this_0.n5(_Char___init__impl__6a9atx(44));
      }
      this_0.m5('{"text":').m5(ChartJson_instance.y8(item_0.ip_1)).m5(',"points":').e6(item_0.jp_1).n5(_Char___init__impl__6a9atx(125));
    }
    this_0.m5(']}');
  }
  this_0.m5(']}');
  return this_0.toString();
};
var XongDat_instance;
function XongDat_getInstance() {
  if (XongDat_instance == null)
    new XongDat();
  return XongDat_instance;
}
var Nature_TOT_instance;
var Nature_TRUNG_instance;
var Nature_XAU_instance;
var Nature_entriesInitialized;
function Nature_initEntries() {
  if (Nature_entriesInitialized)
    return Unit_instance;
  Nature_entriesInitialized = true;
  Nature_TOT_instance = new Nature('TOT', 0, 'T\u1ED1t');
  Nature_TRUNG_instance = new Nature('TRUNG', 1, 'Trung b\xECnh');
  Nature_XAU_instance = new Nature('XAU', 2, 'X\u1EA5u');
}
function Nature(name, ordinal, label) {
  Enum.call(this, name, ordinal);
  this.yf_1 = label;
}
function FortuneItem(name, nature, meaning) {
  this.s8_1 = name;
  this.t8_1 = nature;
  this.u8_1 = meaning;
}
protoOf(FortuneItem).toString = function () {
  return 'FortuneItem(name=' + this.s8_1 + ', nature=' + this.t8_1.toString() + ', meaning=' + this.u8_1 + ')';
};
protoOf(FortuneItem).hashCode = function () {
  var result = getStringHashCode(this.s8_1);
  result = imul_0(result, 31) + this.t8_1.hashCode() | 0;
  result = imul_0(result, 31) + getStringHashCode(this.u8_1) | 0;
  return result;
};
protoOf(FortuneItem).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof FortuneItem))
    return false;
  var tmp0_other_with_cast = other instanceof FortuneItem ? other : THROW_CCE();
  if (!(this.s8_1 === tmp0_other_with_cast.s8_1))
    return false;
  if (!this.t8_1.equals(tmp0_other_with_cast.t8_1))
    return false;
  if (!(this.u8_1 === tmp0_other_with_cast.u8_1))
    return false;
  return true;
};
function YearlyFortuneResult(birthYear, gender, viewYear, viewYearCanChi, age, star, starMonthlyDay, han, tamTai, kimLau, hoangOc) {
  this.bh_1 = birthYear;
  this.ch_1 = gender;
  this.dh_1 = viewYear;
  this.eh_1 = viewYearCanChi;
  this.fh_1 = age;
  this.gh_1 = star;
  this.hh_1 = starMonthlyDay;
  this.ih_1 = han;
  this.jh_1 = tamTai;
  this.kh_1 = kimLau;
  this.lh_1 = hoangOc;
}
protoOf(YearlyFortuneResult).toString = function () {
  return 'YearlyFortuneResult(birthYear=' + this.bh_1 + ', gender=' + this.ch_1.toString() + ', viewYear=' + this.dh_1 + ', viewYearCanChi=' + this.eh_1 + ', age=' + this.fh_1 + ', star=' + this.gh_1.toString() + ', starMonthlyDay=' + this.hh_1 + ', han=' + this.ih_1.toString() + ', tamTai=' + this.jh_1.toString() + ', kimLau=' + this.kh_1.toString() + ', hoangOc=' + this.lh_1.toString() + ')';
};
protoOf(YearlyFortuneResult).hashCode = function () {
  var result = this.bh_1;
  result = imul_0(result, 31) + this.ch_1.hashCode() | 0;
  result = imul_0(result, 31) + this.dh_1 | 0;
  result = imul_0(result, 31) + getStringHashCode(this.eh_1) | 0;
  result = imul_0(result, 31) + this.fh_1 | 0;
  result = imul_0(result, 31) + this.gh_1.hashCode() | 0;
  result = imul_0(result, 31) + this.hh_1 | 0;
  result = imul_0(result, 31) + this.ih_1.hashCode() | 0;
  result = imul_0(result, 31) + this.jh_1.hashCode() | 0;
  result = imul_0(result, 31) + this.kh_1.hashCode() | 0;
  result = imul_0(result, 31) + this.lh_1.hashCode() | 0;
  return result;
};
protoOf(YearlyFortuneResult).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof YearlyFortuneResult))
    return false;
  var tmp0_other_with_cast = other instanceof YearlyFortuneResult ? other : THROW_CCE();
  if (!(this.bh_1 === tmp0_other_with_cast.bh_1))
    return false;
  if (!this.ch_1.equals(tmp0_other_with_cast.ch_1))
    return false;
  if (!(this.dh_1 === tmp0_other_with_cast.dh_1))
    return false;
  if (!(this.eh_1 === tmp0_other_with_cast.eh_1))
    return false;
  if (!(this.fh_1 === tmp0_other_with_cast.fh_1))
    return false;
  if (!this.gh_1.equals(tmp0_other_with_cast.gh_1))
    return false;
  if (!(this.hh_1 === tmp0_other_with_cast.hh_1))
    return false;
  if (!this.ih_1.equals(tmp0_other_with_cast.ih_1))
    return false;
  if (!this.jh_1.equals(tmp0_other_with_cast.jh_1))
    return false;
  if (!this.kh_1.equals(tmp0_other_with_cast.kh_1))
    return false;
  if (!this.lh_1.equals(tmp0_other_with_cast.lh_1))
    return false;
  return true;
};
function StarDef(name, nature, day, meaning) {
  this.aq_1 = name;
  this.bq_1 = nature;
  this.cq_1 = day;
  this.dq_1 = meaning;
}
protoOf(StarDef).toString = function () {
  return 'StarDef(name=' + this.aq_1 + ', nature=' + this.bq_1.toString() + ', day=' + this.cq_1 + ', meaning=' + this.dq_1 + ')';
};
protoOf(StarDef).hashCode = function () {
  var result = getStringHashCode(this.aq_1);
  result = imul_0(result, 31) + this.bq_1.hashCode() | 0;
  result = imul_0(result, 31) + this.cq_1 | 0;
  result = imul_0(result, 31) + getStringHashCode(this.dq_1) | 0;
  return result;
};
protoOf(StarDef).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof StarDef))
    return false;
  var tmp0_other_with_cast = other instanceof StarDef ? other : THROW_CCE();
  if (!(this.aq_1 === tmp0_other_with_cast.aq_1))
    return false;
  if (!this.bq_1.equals(tmp0_other_with_cast.bq_1))
    return false;
  if (!(this.cq_1 === tmp0_other_with_cast.cq_1))
    return false;
  if (!(this.dq_1 === tmp0_other_with_cast.dq_1))
    return false;
  return true;
};
function YearlyFortune() {
  YearlyFortune_instance = this;
  this.a9_1 = new StarDef('La H\u1EA7u', Nature_XAU_getInstance(), 8, 'Hung tinh, d\u1EC5 g\u1EB7p chuy\u1EC7n th\u1ECB phi, r\u1EAFc r\u1ED1i gi\u1EA5y t\u1EDD, lo l\u1EAFng; n\xEAn c\u1EA9n tr\u1ECDng l\u1EDDi n\xF3i.');
  this.b9_1 = new StarDef('Th\u1ED5 T\xFA', Nature_TRUNG_getInstance(), 19, 'Sao trung t\xEDnh, \u0111\u1EC1 ph\xF2ng ti\u1EC3u nh\xE2n, chuy\u1EC7n gia \u0111\u1EA1o ch\u01B0a y\xEAn; kh\xF4ng n\xEAn \u0111i xa nhi\u1EC1u.');
  this.c9_1 = new StarDef('Th\u1EE7y Di\u1EC7u', Nature_TRUNG_getInstance(), 21, 'Ph\xFAc l\u1ED9c tinh nh\u01B0ng k\u1EF5 s\xF4ng n\u01B0\u1EDBc; t\xE0i l\u1ED9c kh\xE1, n\xEAn c\u1EA9n th\u1EADn khi \u0111i l\u1EA1i \u0111\u01B0\u1EDDng th\u1EE7y.');
  this.d9_1 = new StarDef('Th\xE1i B\u1EA1ch', Nature_XAU_getInstance(), 15, 'Hung tinh, d\u1EC5 hao t\xE1n ti\u1EC1n b\u1EA1c; n\xEAn chi ti\xEAu c\u1EA9n tr\u1ECDng, tr\xE1nh \u0111\u1EA7u t\u01B0 m\u1EA1o hi\u1EC3m.');
  this.e9_1 = new StarDef('Th\xE1i D\u01B0\u01A1ng', Nature_TOT_getInstance(), 27, 'C\xE1t tinh, c\xF4ng vi\u1EC7c hanh th\xF4ng, c\xF3 qu\xFD nh\xE2n gi\xFAp, nh\u1EA5t l\xE0 v\u1EDBi nam gi\u1EDBi.');
  this.f9_1 = new StarDef('V\xE2n H\xE1n', Nature_TRUNG_getInstance(), 29, 'Hung tinh nh\u1EB9, d\u1EC5 n\xF3ng n\u1EA3y, va ch\u1EA1m; gi\u1EEF h\xF2a kh\xED, c\u1EA9n th\u1EADn gi\u1EA5y t\u1EDD.');
  this.g9_1 = new StarDef('K\u1EBF \u0110\xF4', Nature_XAU_getInstance(), 18, 'Hung tinh, \u0111\u1EC1 ph\xF2ng bu\u1ED3n phi\u1EC1n, th\u1ECB phi, nh\u1EA5t l\xE0 v\u1EDBi n\u1EEF gi\u1EDBi; n\xEAn gi\u1EEF b\xECnh t\u0129nh.');
  this.h9_1 = new StarDef('Th\xE1i \xC2m', Nature_TOT_getInstance(), 26, 'C\xE1t tinh, t\xE0i l\u1ED9c v\xE0 danh ti\u1EBFng t\u1ED1t, thu\u1EADn l\u1EE3i cho n\u1EEF gi\u1EDBi.');
  this.i9_1 = new StarDef('M\u1ED9c \u0110\u1EE9c', Nature_TOT_getInstance(), 25, 'C\xE1t tinh, m\u1ECDi vi\u1EC7c \xEAm \u0111\u1EB9p, gia \u0111\u1EA1o h\xF2a thu\u1EADn, c\xF3 tin vui.');
  this.j9_1 = listOf_0([this.a9_1, this.b9_1, this.c9_1, this.d9_1, this.e9_1, this.f9_1, this.g9_1, this.h9_1, this.i9_1]);
  this.k9_1 = listOf_0([this.g9_1, this.f9_1, this.i9_1, this.h9_1, this.b9_1, this.a9_1, this.e9_1, this.d9_1, this.c9_1]);
  this.l9_1 = listOf_0([new FortuneItem('Hu\u1EF3nh Tuy\u1EC1n', Nature_XAU_getInstance(), '\u0110\u1EC1 ph\xF2ng \u1ED1m \u0111au, s\u1EE9c kh\u1ECFe gi\u1EA3m s\xFAt; n\xEAn kh\xE1m s\u1EE9c kh\u1ECFe \u0111\u1ECBnh k\u1EF3, ngh\u1EC9 ng\u01A1i h\u1EE3p l\xFD.'), new FortuneItem('Tam Kheo', Nature_XAU_getInstance(), 'D\u1EC5 \u0111au nh\u1EE9c tay ch\xE2n, m\u1EAFt; c\u1EA9n th\u1EADn khi v\u1EADn \u0111\u1ED9ng, \u0111i l\u1EA1i.'), new FortuneItem('Ng\u0169 M\u1ED9', Nature_XAU_getInstance(), 'D\u1EC5 hao t\u1ED1n ti\u1EC1n c\u1EE7a; n\xEAn chi ti\xEAu c\xF3 k\u1EBF ho\u1EA1ch.'), new FortuneItem('Thi\xEAn Tinh', Nature_XAU_getInstance(), 'D\u1EC5 g\u1EB7p th\u1ECB phi, tranh ch\u1EA5p, ki\u1EC7n t\u1EE5ng; tr\xE1nh d\xEDnh v\xE0o chuy\u1EC7n ng\u01B0\u1EDDi kh\xE1c.'), new FortuneItem('To\xE1n T\u1EADn', Nature_XAU_getInstance(), 'T\xE0i l\u1ED9c d\u1EC5 hao t\xE1n, l\xE0m \u0103n tr\u1EAFc tr\u1EDF; kh\xF4ng n\xEAn m\u1EA1o hi\u1EC3m.'), new FortuneItem('Thi\xEAn La', Nature_XAU_getInstance(), 'D\u1EC5 g\u1EB7p chuy\u1EC7n r\u1ED1i ren, t\xE2m tr\u1EA1ng b\u1EA5t an; n\xEAn gi\u1EEF tinh th\u1EA7n tho\u1EA3i m\xE1i.'), new FortuneItem('\u0110\u1ECBa V\xF5ng', Nature_XAU_getInstance(), 'D\u1EC5 v\u01B0\u1EDBng tai ti\u1EBFng, r\u1EAFc r\u1ED1i ph\xE1p l\xFD; c\u1EA9n tr\u1ECDng gi\u1EA5y t\u1EDD, h\u1EE3p \u0111\u1ED3ng.'), new FortuneItem('Di\xEAm V\u01B0\u01A1ng', Nature_XAU_getInstance(), 'Ng\u01B0\u1EDDi th\xE2n \u1EDF xa c\xF3 th\u1EC3 c\xF3 tin kh\xF4ng vui; n\xEAn quan t\xE2m, h\u1ECFi han gia \u0111\xECnh.')]);
  this.m9_1 = listOf_0([new FortuneItem('Nh\u1EA5t C\xE1t', Nature_TOT_getInstance(), 'L\xE0m nh\xE0 n\u0103m n\xE0y t\u1ED1t, m\u1ECDi vi\u1EC7c hanh th\xF4ng.'), new FortuneItem('Nh\xEC Nghi', Nature_TOT_getInstance(), 'L\xE0m nh\xE0 n\u0103m n\xE0y t\u1ED1t, gia \u0111\u1EA1o thu\u1EADn l\u1EE3i.'), new FortuneItem('Tam \u0110\u1ECBa S\xE1t', Nature_XAU_getInstance(), 'Ph\u1EA1m Hoang \u1ED0c (Tam \u0110\u1ECBa S\xE1t), d\xE2n gian ki\xEAng l\xE0m nh\xE0 n\u0103m n\xE0y.'), new FortuneItem('T\u1EE9 T\u1EA5n T\xE0i', Nature_TOT_getInstance(), 'L\xE0m nh\xE0 n\u0103m n\xE0y t\u1ED1t, t\xE0i l\u1ED9c t\u0103ng ti\u1EBFn.'), new FortuneItem('Ng\u0169 Th\u1ECD T\u1EED', Nature_XAU_getInstance(), 'Ph\u1EA1m Hoang \u1ED0c (Ng\u0169 Th\u1ECD T\u1EED), d\xE2n gian ki\xEAng l\xE0m nh\xE0 n\u0103m n\xE0y.'), new FortuneItem('L\u1EE5c Hoang \u1ED0c', Nature_XAU_getInstance(), 'Ph\u1EA1m Hoang \u1ED0c (L\u1EE5c Hoang \u1ED0c), d\xE2n gian ki\xEAng l\xE0m nh\xE0 n\u0103m n\xE0y.')]);
}
protoOf(YearlyFortune).n9 = function (birthLunarYear, viewYear) {
  return (viewYear - birthLunarYear | 0) + 1 | 0;
};
protoOf(YearlyFortune).eq = function (age, gender) {
  var list = gender.equals(Gender_NAM_getInstance()) ? this.j9_1 : this.k9_1;
  var s = list.k(CanChi_getInstance().va(age - 10 | 0, 9));
  return to(new FortuneItem(s.aq_1, s.bq_1, s.dq_1), s.cq_1);
};
protoOf(YearlyFortune).fq = function (age, gender) {
  var f = age - (age / 10 | 0) | 0;
  return gender.equals(Gender_NAM_getInstance()) ? this.l9_1.k(CanChi_getInstance().va(f - 1 | 0, 8)) : this.l9_1.k(CanChi_getInstance().va(5 - f | 0, 8));
};
protoOf(YearlyFortune).q9 = function (birthLunarYear, viewYear) {
  // Inline function 'kotlin.intArrayOf' call
  var start = (new Int32Array([2, 11, 8, 5]))[CanChi_getInstance().zb(birthLunarYear) % 4 | 0];
  // Inline function 'kotlin.collections.map' call
  var this_0 = numberRangeToNumber(0, 2);
  // Inline function 'kotlin.collections.mapTo' call
  var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
  var inductionVariable = this_0.v7_1;
  var last = this_0.w7_1;
  if (inductionVariable <= last)
    do {
      var item = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      // Inline function 'com.tuvi.core.YearlyFortune.tamTai.<anonymous>' call
      var it = item;
      var tmp$ret$1 = CanChi_getInstance().s9_1.k(CanChi_getInstance().mb(start + it | 0));
      destination.e(tmp$ret$1);
    }
     while (!(item === last));
  var years = destination;
  var pos = CanChi_getInstance().mb(CanChi_getInstance().zb(viewYear) - start | 0);
  var tmp;
  if (pos <= 2) {
    var which = listOf_0(['n\u0103m \u0111\u1EA7u', 'n\u0103m gi\u1EEFa', 'n\u0103m cu\u1ED1i']).k(pos);
    tmp = new FortuneItem('Ph\u1EA1m Tam Tai (' + which + ')', Nature_XAU_getInstance(), 'Tu\u1ED5i n\xE0y g\u1EB7p Tam Tai v\xE0o c\xE1c n\u0103m ' + joinToString_0(years, ', ') + '. D\xE2n gian khuy\xEAn tr\xE1nh vi\u1EC7c l\u1EDBn nh\u01B0 c\u01B0\u1EDBi h\u1ECFi, l\xE0m nh\xE0, kh\u1EDFi nghi\u1EC7p l\u1EDBn.');
  } else {
    tmp = new FortuneItem('Kh\xF4ng ph\u1EA1m Tam Tai', Nature_TOT_getInstance(), 'Tu\u1ED5i n\xE0y g\u1EB7p Tam Tai v\xE0o c\xE1c n\u0103m ' + joinToString_0(years, ', ') + '.');
  }
  return tmp;
};
protoOf(YearlyFortune).o9 = function (age) {
  switch (age % 9 | 0) {
    case 1:
      return new FortuneItem('Kim L\xE2u Th\xE2n', Nature_XAU_getInstance(), 'D\xE2n gian cho l\xE0 b\u1EA5t l\u1EE3i cho b\u1EA3n th\xE2n; ki\xEAng c\u01B0\u1EDBi h\u1ECFi (v\u1EDBi n\u1EEF), l\xE0m nh\xE0 (v\u1EDBi ch\u1EE7 nh\xE0).');
    case 3:
      return new FortuneItem('Kim L\xE2u Th\xEA', Nature_XAU_getInstance(), 'D\xE2n gian cho l\xE0 b\u1EA5t l\u1EE3i cho v\u1EE3/ch\u1ED3ng; ki\xEAng c\u01B0\u1EDBi h\u1ECFi, l\xE0m nh\xE0.');
    case 6:
      return new FortuneItem('Kim L\xE2u T\u1EED', Nature_XAU_getInstance(), 'D\xE2n gian cho l\xE0 b\u1EA5t l\u1EE3i cho con c\xE1i; ki\xEAng c\u01B0\u1EDBi h\u1ECFi, l\xE0m nh\xE0.');
    case 8:
      return new FortuneItem('Kim L\xE2u L\u1EE5c S\xFAc', Nature_XAU_getInstance(), 'D\xE2n gian cho l\xE0 b\u1EA5t l\u1EE3i cho v\u1EADt nu\xF4i, t\xE0i s\u1EA3n; ki\xEAng l\xE0m nh\xE0, c\u01B0\u1EDBi h\u1ECFi.');
    default:
      return new FortuneItem('Kh\xF4ng ph\u1EA1m Kim L\xE2u', Nature_TOT_getInstance(), 'N\u0103m n\xE0y kh\xF4ng ph\u1EA1m Kim L\xE2u.');
  }
};
protoOf(YearlyFortune).p9 = function (age) {
  return this.m9_1.k(CanChi_getInstance().va(((age / 10 | 0) - 1 | 0) + (age % 10 | 0) | 0, 6));
};
protoOf(YearlyFortune).ah = function (birthLunarYear, gender, viewYear) {
  var a = this.n9(birthLunarYear, viewYear);
  var _destruct__k2r9zo = this.eq(a, gender);
  var s = _destruct__k2r9zo.f7();
  var day = _destruct__k2r9zo.g7();
  return new YearlyFortuneResult(birthLunarYear, gender, viewYear, CanChi_getInstance().v9(viewYear), a, s, day, this.fq(a, gender), this.q9(birthLunarYear, viewYear), this.o9(a), this.p9(a));
};
var YearlyFortune_instance;
function YearlyFortune_getInstance() {
  if (YearlyFortune_instance == null)
    new YearlyFortune();
  return YearlyFortune_instance;
}
function Nature_TOT_getInstance() {
  Nature_initEntries();
  return Nature_TOT_instance;
}
function Nature_TRUNG_getInstance() {
  Nature_initEntries();
  return Nature_TRUNG_instance;
}
function Nature_XAU_getInstance() {
  Nature_initEntries();
  return Nature_XAU_instance;
}
function tuViChart(name, gender, day, month, year, hourChi, viewYear) {
  return ChartJson_instance.mg(name, gender, day, month, year, hourChi, viewYear);
}
function lunarToSolar(day, month, year, leap) {
  return ChartJson_instance.pg(day, month, year, leap);
}
function chartSchemaVersion() {
  return 1;
}
function compatScore(genderA, dayA, monthA, yearA, hourA, genderB, dayB, monthB, yearB, hourB, viewYear) {
  return CompatJson_instance.ak(genderA, dayA, monthA, yearA, hourA, genderB, dayB, monthB, yearB, hourB, viewYear);
}
function compatScoreMode(mode, genderA, dayA, monthA, yearA, hourA, genderB, dayB, monthB, yearB, hourB, viewYear) {
  return CompatJson_instance.bk(mode, genderA, dayA, monthA, yearA, hourA, genderB, dayB, monthB, yearB, hourB, viewYear);
}
function compatReport(mode, nameA, genderA, dayA, monthA, yearA, hourA, nameB, genderB, dayB, monthB, yearB, hourB, viewYear) {
  return CompatReport_getInstance().hm(mode, nameA, genderA, dayA, monthA, yearA, hourA, nameB, genderB, dayB, monthB, yearB, hourB, viewYear);
}
function xongDat(day, month, year, viewYear, from, to, limit) {
  return XongDat_getInstance().zp(day, month, year, viewYear, from, to, limit);
}
function dayTaskList() {
  return DayTasks_getInstance().xn();
}
function dayTaskDays(key, year, month, birthYear) {
  return DayTasks_getInstance().yn(key, year, month, birthYear);
}
function tuoiLamNha(birthLunarYear, from, n) {
  return AgeTools_instance.z8(birthLunarYear, from, n);
}
function tuoiCuoi(birthLunarYear, gender, from, n) {
  return AgeTools_instance.w9(birthLunarYear, gender, from, n);
}
function fengShuiDial() {
  return FengShuiJson_instance.zn();
}
function fengShuiPerson(birthLunarYear, gender) {
  return FengShuiJson_instance.eo(birthLunarYear, gender);
}
function fengShuiHouse(birthLunarYear, gender, facing) {
  return FengShuiJson_instance.jo(birthLunarYear, gender, facing);
}
//region block: post-declaration
protoOf(InternalHashMap).z3 = containsAllEntries;
//endregion
//region block: init
Unit_instance = new Unit();
Companion_instance_0 = new Companion_0();
_stableSortingIsSupported = null;
Companion_instance_3 = new Companion_3();
Companion_instance_5 = new Companion_5();
Companion_instance_6 = new Companion_6();
Companion_instance_7 = new Companion_7();
EmptyIterator_instance = new EmptyIterator();
Companion_instance_9 = new Companion_9();
AgeTools_instance = new AgeTools();
ChartJson_instance = new ChartJson();
CompatJson_instance = new CompatJson();
CompatParent_instance = new CompatParent();
Companion_instance_10 = new Companion_10();
FengShuiJson_instance = new FengShuiJson();
LunarCalendar_instance = new LunarCalendar();
Companion_instance_11 = new Companion_11();
//endregion
//region block: exports
export {
  tuViChart as tuViChart,
  lunarToSolar as lunarToSolar,
  chartSchemaVersion as chartSchemaVersion,
  compatScore as compatScore,
  compatScoreMode as compatScoreMode,
  compatReport as compatReport,
  xongDat as xongDat,
  dayTaskList as dayTaskList,
  dayTaskDays as dayTaskDays,
  tuoiLamNha as tuoiLamNha,
  tuoiCuoi as tuoiCuoi,
  fengShuiDial as fengShuiDial,
  fengShuiPerson as fengShuiPerson,
  fengShuiHouse as fengShuiHouse,
};
//endregion

//# sourceMappingURL=linhco-core.mjs.map
