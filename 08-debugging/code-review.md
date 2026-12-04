## Code Review Exercise

Write your code review here in markdown format.
Issue 1:
the "finally" block replaces the loader container's entire class atrribute with diplay-none. This removes loading-container, which createLoadingContainer() uses to find the element. Clicking "Load new cats facts" afterwards clears the existing facts and throws a TypeError. The solution is to add and remove display-none using classList.

original code:
loadingContainer.append(loader);

updated:
loadingContainer.replaceChildren(loader);
loadingContainer.classList.remove('display-none');

and then inside fetchCatFacts():
loading.setAttribute('class', 'display-none');

updated:
loading.classList.add('display-none');

Issue 2:
The submit and reset inpuits appear after the closing </form> tag and do not have a form attibute. So they are not associated with the request information form... and clicking them doesn't perform the intended actions. Adding form="RequestInfo" to both inputs associates the mwith the existing form.

original html:

</form>

<div
  class="form space-evenly-distributed-row-container form-buttons-container"
>
  <input class="form-button" type="submit" value="submit" />
  <input class="form-button" type="reset" value="reset" />
</div>

fixed version:

<input
  class="form-button"
  type="submit"
  value="submit"
  form="RequestInfo"
/>

<input
  class="form-button"
  type="reset"
  value="reset"
  form="RequestInfo"
/>
